import { Elysia, t } from 'elysia'
import {
  ConfigContextSchema,
  ContentTypeSchema,
  CustomFieldSchema,
  CustomLinkSchema,
  ExportTemplateSchema,
  ImageAttachmentSchema,
  JobResultSchema,
  JournalEntrySchema,
  NestedClusterSchema,
  NestedClusterGroupSchema,
  NestedClusterTypeSchema,
  NestedDeviceRoleSchema,
  NestedDeviceTypeSchema,
  NestedLocationSchema,
  NestedManufacturerSchema,
  NestedPlatformSchema,
  NestedRegionSchema,
  NestedSiteSchema,
  NestedSiteGroupSchema,
  NestedTagSchema,
  NestedTenantSchema,
  NestedTenantGroupSchema,
  NestedUserSchema,
  ObjectChangeSchema,
  SavedFilterSchema,
  TagSchema,
  WebhookSchema,
  WritableConfigContextSchema,
  WritableCustomFieldSchema,
  WritableJournalEntrySchema,
} from '../../components/schemas'
import { ExtrasModel } from './model'

export const extras = new Elysia()
  .model({
    ConfigContext: ConfigContextSchema,
    ContentType: ContentTypeSchema,
    CustomField: CustomFieldSchema,
    CustomLink: CustomLinkSchema,
    ExportTemplate: ExportTemplateSchema,
    ImageAttachment: ImageAttachmentSchema,
    JobResult: JobResultSchema,
    JournalEntry: JournalEntrySchema,
    NestedCluster: NestedClusterSchema,
    NestedClusterGroup: NestedClusterGroupSchema,
    NestedClusterType: NestedClusterTypeSchema,
    NestedDeviceRole: NestedDeviceRoleSchema,
    NestedDeviceType: NestedDeviceTypeSchema,
    NestedLocation: NestedLocationSchema,
    NestedManufacturer: NestedManufacturerSchema,
    NestedPlatform: NestedPlatformSchema,
    NestedRegion: NestedRegionSchema,
    NestedSite: NestedSiteSchema,
    NestedSiteGroup: NestedSiteGroupSchema,
    NestedTag: NestedTagSchema,
    NestedTenant: NestedTenantSchema,
    NestedTenantGroup: NestedTenantGroupSchema,
    NestedUser: NestedUserSchema,
    ObjectChange: ObjectChangeSchema,
    SavedFilter: SavedFilterSchema,
    Tag: TagSchema,
    Webhook: WebhookSchema,
    WritableConfigContext: WritableConfigContextSchema,
    WritableCustomField: WritableCustomFieldSchema,
    WritableJournalEntry: WritableJournalEntrySchema,
  })
  .get('/extras/config-contexts', ({ query }) => { throw new Error('Not implemented') }, {
    query: ExtrasModel.extrasConfigContextsListQuery,
    response: { 200: ExtrasModel.extrasConfigContextsListResponse200 },
    detail: { tags: ['extras'], operationId: 'extras_config-contexts_list' },
  })
  .put('/extras/config-contexts', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableConfigContext',
    response: { 200: 'ConfigContext' },
    detail: { tags: ['extras'], operationId: 'extras_config-contexts_bulk_update' },
  })
  .post('/extras/config-contexts', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableConfigContext',
    response: { 201: 'ConfigContext' },
    detail: { tags: ['extras'], operationId: 'extras_config-contexts_create' },
  })
  .delete('/extras/config-contexts', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['extras'], operationId: 'extras_config-contexts_bulk_delete' },
  })
  .patch('/extras/config-contexts', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableConfigContext',
    response: { 200: 'ConfigContext' },
    detail: { tags: ['extras'], operationId: 'extras_config-contexts_bulk_partial_update' },
  })
  .get('/extras/config-contexts/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ExtrasModel.extrasConfigContextsReadParams,
    response: { 200: 'ConfigContext' },
    detail: { tags: ['extras'], operationId: 'extras_config-contexts_read' },
  })
  .put('/extras/config-contexts/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ExtrasModel.extrasConfigContextsUpdateParams,
    body: 'WritableConfigContext',
    response: { 200: 'ConfigContext' },
    detail: { tags: ['extras'], operationId: 'extras_config-contexts_update' },
  })
  .delete('/extras/config-contexts/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ExtrasModel.extrasConfigContextsDeleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['extras'], operationId: 'extras_config-contexts_delete' },
  })
  .patch('/extras/config-contexts/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ExtrasModel.extrasConfigContextsPartialUpdateParams,
    body: 'WritableConfigContext',
    response: { 200: 'ConfigContext' },
    detail: { tags: ['extras'], operationId: 'extras_config-contexts_partial_update' },
  })
  .get('/extras/content-types', ({ query }) => { throw new Error('Not implemented') }, {
    query: ExtrasModel.extrasContentTypesListQuery,
    response: { 200: ExtrasModel.extrasContentTypesListResponse200 },
    detail: {
      tags: ['extras'],
      description:
        'Read-only list of ContentTypes. Limit results to ContentTypes pertinent to NetBox objects.',
      operationId: 'extras_content-types_list',
    },
  })
  .get('/extras/content-types/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ExtrasModel.extrasContentTypesReadParams,
    response: { 200: 'ContentType' },
    detail: {
      tags: ['extras'],
      description:
        'Read-only list of ContentTypes. Limit results to ContentTypes pertinent to NetBox objects.',
      operationId: 'extras_content-types_read',
    },
  })
  .get('/extras/custom-fields', ({ query }) => { throw new Error('Not implemented') }, {
    query: ExtrasModel.extrasCustomFieldsListQuery,
    response: { 200: ExtrasModel.extrasCustomFieldsListResponse200 },
    detail: { tags: ['extras'], operationId: 'extras_custom-fields_list' },
  })
  .put('/extras/custom-fields', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableCustomField',
    response: { 200: 'CustomField' },
    detail: { tags: ['extras'], operationId: 'extras_custom-fields_bulk_update' },
  })
  .post('/extras/custom-fields', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableCustomField',
    response: { 201: 'CustomField' },
    detail: { tags: ['extras'], operationId: 'extras_custom-fields_create' },
  })
  .delete('/extras/custom-fields', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['extras'], operationId: 'extras_custom-fields_bulk_delete' },
  })
  .patch('/extras/custom-fields', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableCustomField',
    response: { 200: 'CustomField' },
    detail: { tags: ['extras'], operationId: 'extras_custom-fields_bulk_partial_update' },
  })
  .get('/extras/custom-fields/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ExtrasModel.extrasCustomFieldsReadParams,
    response: { 200: 'CustomField' },
    detail: { tags: ['extras'], operationId: 'extras_custom-fields_read' },
  })
  .put('/extras/custom-fields/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ExtrasModel.extrasCustomFieldsUpdateParams,
    body: 'WritableCustomField',
    response: { 200: 'CustomField' },
    detail: { tags: ['extras'], operationId: 'extras_custom-fields_update' },
  })
  .delete('/extras/custom-fields/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ExtrasModel.extrasCustomFieldsDeleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['extras'], operationId: 'extras_custom-fields_delete' },
  })
  .patch('/extras/custom-fields/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ExtrasModel.extrasCustomFieldsPartialUpdateParams,
    body: 'WritableCustomField',
    response: { 200: 'CustomField' },
    detail: { tags: ['extras'], operationId: 'extras_custom-fields_partial_update' },
  })
  .get('/extras/custom-links', ({ query }) => { throw new Error('Not implemented') }, {
    query: ExtrasModel.extrasCustomLinksListQuery,
    response: { 200: ExtrasModel.extrasCustomLinksListResponse200 },
    detail: { tags: ['extras'], operationId: 'extras_custom-links_list' },
  })
  .put('/extras/custom-links', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CustomLink',
    response: { 200: 'CustomLink' },
    detail: { tags: ['extras'], operationId: 'extras_custom-links_bulk_update' },
  })
  .post('/extras/custom-links', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CustomLink',
    response: { 201: 'CustomLink' },
    detail: { tags: ['extras'], operationId: 'extras_custom-links_create' },
  })
  .delete('/extras/custom-links', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['extras'], operationId: 'extras_custom-links_bulk_delete' },
  })
  .patch('/extras/custom-links', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CustomLink',
    response: { 200: 'CustomLink' },
    detail: { tags: ['extras'], operationId: 'extras_custom-links_bulk_partial_update' },
  })
  .get('/extras/custom-links/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ExtrasModel.extrasCustomLinksReadParams,
    response: { 200: 'CustomLink' },
    detail: { tags: ['extras'], operationId: 'extras_custom-links_read' },
  })
  .put('/extras/custom-links/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ExtrasModel.extrasCustomLinksUpdateParams,
    body: 'CustomLink',
    response: { 200: 'CustomLink' },
    detail: { tags: ['extras'], operationId: 'extras_custom-links_update' },
  })
  .delete('/extras/custom-links/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ExtrasModel.extrasCustomLinksDeleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['extras'], operationId: 'extras_custom-links_delete' },
  })
  .patch('/extras/custom-links/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ExtrasModel.extrasCustomLinksPartialUpdateParams,
    body: 'CustomLink',
    response: { 200: 'CustomLink' },
    detail: { tags: ['extras'], operationId: 'extras_custom-links_partial_update' },
  })
  .get('/extras/export-templates', ({ query }) => { throw new Error('Not implemented') }, {
    query: ExtrasModel.extrasExportTemplatesListQuery,
    response: { 200: ExtrasModel.extrasExportTemplatesListResponse200 },
    detail: { tags: ['extras'], operationId: 'extras_export-templates_list' },
  })
  .put('/extras/export-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ExportTemplate',
    response: { 200: 'ExportTemplate' },
    detail: { tags: ['extras'], operationId: 'extras_export-templates_bulk_update' },
  })
  .post('/extras/export-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ExportTemplate',
    response: { 201: 'ExportTemplate' },
    detail: { tags: ['extras'], operationId: 'extras_export-templates_create' },
  })
  .delete('/extras/export-templates', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['extras'], operationId: 'extras_export-templates_bulk_delete' },
  })
  .patch('/extras/export-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ExportTemplate',
    response: { 200: 'ExportTemplate' },
    detail: { tags: ['extras'], operationId: 'extras_export-templates_bulk_partial_update' },
  })
  .get('/extras/export-templates/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ExtrasModel.extrasExportTemplatesReadParams,
    response: { 200: 'ExportTemplate' },
    detail: { tags: ['extras'], operationId: 'extras_export-templates_read' },
  })
  .put('/extras/export-templates/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ExtrasModel.extrasExportTemplatesUpdateParams,
    body: 'ExportTemplate',
    response: { 200: 'ExportTemplate' },
    detail: { tags: ['extras'], operationId: 'extras_export-templates_update' },
  })
  .delete('/extras/export-templates/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ExtrasModel.extrasExportTemplatesDeleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['extras'], operationId: 'extras_export-templates_delete' },
  })
  .patch('/extras/export-templates/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ExtrasModel.extrasExportTemplatesPartialUpdateParams,
    body: 'ExportTemplate',
    response: { 200: 'ExportTemplate' },
    detail: { tags: ['extras'], operationId: 'extras_export-templates_partial_update' },
  })
  .get('/extras/image-attachments', ({ query }) => { throw new Error('Not implemented') }, {
    query: ExtrasModel.extrasImageAttachmentsListQuery,
    response: { 200: ExtrasModel.extrasImageAttachmentsListResponse200 },
    detail: { tags: ['extras'], operationId: 'extras_image-attachments_list' },
  })
  .put('/extras/image-attachments', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ImageAttachment',
    response: { 200: 'ImageAttachment' },
    detail: { tags: ['extras'], operationId: 'extras_image-attachments_bulk_update' },
  })
  .post('/extras/image-attachments', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ImageAttachment',
    response: { 201: 'ImageAttachment' },
    detail: { tags: ['extras'], operationId: 'extras_image-attachments_create' },
  })
  .delete('/extras/image-attachments', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['extras'], operationId: 'extras_image-attachments_bulk_delete' },
  })
  .patch('/extras/image-attachments', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ImageAttachment',
    response: { 200: 'ImageAttachment' },
    detail: { tags: ['extras'], operationId: 'extras_image-attachments_bulk_partial_update' },
  })
  .get('/extras/image-attachments/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ExtrasModel.extrasImageAttachmentsReadParams,
    response: { 200: 'ImageAttachment' },
    detail: { tags: ['extras'], operationId: 'extras_image-attachments_read' },
  })
  .put('/extras/image-attachments/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ExtrasModel.extrasImageAttachmentsUpdateParams,
    body: 'ImageAttachment',
    response: { 200: 'ImageAttachment' },
    detail: { tags: ['extras'], operationId: 'extras_image-attachments_update' },
  })
  .delete('/extras/image-attachments/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ExtrasModel.extrasImageAttachmentsDeleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['extras'], operationId: 'extras_image-attachments_delete' },
  })
  .patch('/extras/image-attachments/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ExtrasModel.extrasImageAttachmentsPartialUpdateParams,
    body: 'ImageAttachment',
    response: { 200: 'ImageAttachment' },
    detail: { tags: ['extras'], operationId: 'extras_image-attachments_partial_update' },
  })
  .get('/extras/job-results', ({ query }) => { throw new Error('Not implemented') }, {
    query: ExtrasModel.extrasJobResultsListQuery,
    response: { 200: ExtrasModel.extrasJobResultsListResponse200 },
    detail: {
      tags: ['extras'],
      description: 'Retrieve a list of job results',
      operationId: 'extras_job-results_list',
    },
  })
  .get('/extras/job-results/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ExtrasModel.extrasJobResultsReadParams,
    response: { 200: 'JobResult' },
    detail: {
      tags: ['extras'],
      description: 'Retrieve a list of job results',
      operationId: 'extras_job-results_read',
    },
  })
  .get('/extras/journal-entries', ({ query }) => { throw new Error('Not implemented') }, {
    query: ExtrasModel.extrasJournalEntriesListQuery,
    response: { 200: ExtrasModel.extrasJournalEntriesListResponse200 },
    detail: { tags: ['extras'], operationId: 'extras_journal-entries_list' },
  })
  .put('/extras/journal-entries', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableJournalEntry',
    response: { 200: 'JournalEntry' },
    detail: { tags: ['extras'], operationId: 'extras_journal-entries_bulk_update' },
  })
  .post('/extras/journal-entries', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableJournalEntry',
    response: { 201: 'JournalEntry' },
    detail: { tags: ['extras'], operationId: 'extras_journal-entries_create' },
  })
  .delete('/extras/journal-entries', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['extras'], operationId: 'extras_journal-entries_bulk_delete' },
  })
  .patch('/extras/journal-entries', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableJournalEntry',
    response: { 200: 'JournalEntry' },
    detail: { tags: ['extras'], operationId: 'extras_journal-entries_bulk_partial_update' },
  })
  .get('/extras/journal-entries/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ExtrasModel.extrasJournalEntriesReadParams,
    response: { 200: 'JournalEntry' },
    detail: { tags: ['extras'], operationId: 'extras_journal-entries_read' },
  })
  .put('/extras/journal-entries/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ExtrasModel.extrasJournalEntriesUpdateParams,
    body: 'WritableJournalEntry',
    response: { 200: 'JournalEntry' },
    detail: { tags: ['extras'], operationId: 'extras_journal-entries_update' },
  })
  .delete('/extras/journal-entries/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ExtrasModel.extrasJournalEntriesDeleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['extras'], operationId: 'extras_journal-entries_delete' },
  })
  .patch('/extras/journal-entries/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ExtrasModel.extrasJournalEntriesPartialUpdateParams,
    body: 'WritableJournalEntry',
    response: { 200: 'JournalEntry' },
    detail: { tags: ['extras'], operationId: 'extras_journal-entries_partial_update' },
  })
  .get('/extras/object-changes', ({ query }) => { throw new Error('Not implemented') }, {
    query: ExtrasModel.extrasObjectChangesListQuery,
    response: { 200: ExtrasModel.extrasObjectChangesListResponse200 },
    detail: {
      tags: ['extras'],
      description: 'Retrieve a list of recent changes.',
      operationId: 'extras_object-changes_list',
    },
  })
  .get('/extras/object-changes/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ExtrasModel.extrasObjectChangesReadParams,
    response: { 200: 'ObjectChange' },
    detail: {
      tags: ['extras'],
      description: 'Retrieve a list of recent changes.',
      operationId: 'extras_object-changes_read',
    },
  })
  .get('/extras/reports', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['extras'],
      description:
        'Compile all reports and their related results (if any). Result data is deferred in the list view.',
      operationId: 'extras_reports_list',
    },
  })
  .get('/extras/reports/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ExtrasModel.extras_reports_readParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['extras'],
      description: 'Retrieve a single Report identified as "<module>.<report>".',
      operationId: 'extras_reports_read',
    },
  })
  .post('/extras/reports/:id/run', ({ params }) => { throw new Error('Not implemented') }, {
    params: ExtrasModel.extras_reports_runParams,
    response: { 201: t.Void() },
    detail: {
      tags: ['extras'],
      description:
        'Run a Report identified as "<module>.<script>" and return the pending JobResult as the result',
      operationId: 'extras_reports_run',
    },
  })
  .get('/extras/saved-filters', ({ query }) => { throw new Error('Not implemented') }, {
    query: ExtrasModel.extrasSavedFiltersListQuery,
    response: { 200: ExtrasModel.extrasSavedFiltersListResponse200 },
    detail: { tags: ['extras'], operationId: 'extras_saved-filters_list' },
  })
  .put('/extras/saved-filters', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SavedFilter',
    response: { 200: 'SavedFilter' },
    detail: { tags: ['extras'], operationId: 'extras_saved-filters_bulk_update' },
  })
  .post('/extras/saved-filters', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SavedFilter',
    response: { 201: 'SavedFilter' },
    detail: { tags: ['extras'], operationId: 'extras_saved-filters_create' },
  })
  .delete('/extras/saved-filters', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['extras'], operationId: 'extras_saved-filters_bulk_delete' },
  })
  .patch('/extras/saved-filters', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SavedFilter',
    response: { 200: 'SavedFilter' },
    detail: { tags: ['extras'], operationId: 'extras_saved-filters_bulk_partial_update' },
  })
  .get('/extras/saved-filters/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ExtrasModel.extrasSavedFiltersReadParams,
    response: { 200: 'SavedFilter' },
    detail: { tags: ['extras'], operationId: 'extras_saved-filters_read' },
  })
  .put('/extras/saved-filters/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ExtrasModel.extrasSavedFiltersUpdateParams,
    body: 'SavedFilter',
    response: { 200: 'SavedFilter' },
    detail: { tags: ['extras'], operationId: 'extras_saved-filters_update' },
  })
  .delete('/extras/saved-filters/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ExtrasModel.extrasSavedFiltersDeleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['extras'], operationId: 'extras_saved-filters_delete' },
  })
  .patch('/extras/saved-filters/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ExtrasModel.extrasSavedFiltersPartialUpdateParams,
    body: 'SavedFilter',
    response: { 200: 'SavedFilter' },
    detail: { tags: ['extras'], operationId: 'extras_saved-filters_partial_update' },
  })
  .get('/extras/scripts', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['extras'], operationId: 'extras_scripts_list' },
  })
  .get('/extras/scripts/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ExtrasModel.extras_scripts_readParams,
    response: { 200: t.Void() },
    detail: { tags: ['extras'], operationId: 'extras_scripts_read' },
  })
  .get('/extras/tags', ({ query }) => { throw new Error('Not implemented') }, {
    query: ExtrasModel.extras_tags_listQuery,
    response: { 200: ExtrasModel.extras_tags_listResponse200 },
    detail: { tags: ['extras'], operationId: 'extras_tags_list' },
  })
  .put('/extras/tags', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Tag',
    response: { 200: 'Tag' },
    detail: { tags: ['extras'], operationId: 'extras_tags_bulk_update' },
  })
  .post('/extras/tags', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Tag',
    response: { 201: 'Tag' },
    detail: { tags: ['extras'], operationId: 'extras_tags_create' },
  })
  .delete('/extras/tags', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['extras'], operationId: 'extras_tags_bulk_delete' },
  })
  .patch('/extras/tags', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Tag',
    response: { 200: 'Tag' },
    detail: { tags: ['extras'], operationId: 'extras_tags_bulk_partial_update' },
  })
  .get('/extras/tags/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ExtrasModel.extras_tags_readParams,
    response: { 200: 'Tag' },
    detail: { tags: ['extras'], operationId: 'extras_tags_read' },
  })
  .put('/extras/tags/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ExtrasModel.extras_tags_updateParams,
    body: 'Tag',
    response: { 200: 'Tag' },
    detail: { tags: ['extras'], operationId: 'extras_tags_update' },
  })
  .delete('/extras/tags/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ExtrasModel.extras_tags_deleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['extras'], operationId: 'extras_tags_delete' },
  })
  .patch('/extras/tags/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ExtrasModel.extras_tags_partial_updateParams,
    body: 'Tag',
    response: { 200: 'Tag' },
    detail: { tags: ['extras'], operationId: 'extras_tags_partial_update' },
  })
  .get('/extras/webhooks', ({ query }) => { throw new Error('Not implemented') }, {
    query: ExtrasModel.extras_webhooks_listQuery,
    response: { 200: ExtrasModel.extras_webhooks_listResponse200 },
    detail: { tags: ['extras'], operationId: 'extras_webhooks_list' },
  })
  .put('/extras/webhooks', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Webhook',
    response: { 200: 'Webhook' },
    detail: { tags: ['extras'], operationId: 'extras_webhooks_bulk_update' },
  })
  .post('/extras/webhooks', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Webhook',
    response: { 201: 'Webhook' },
    detail: { tags: ['extras'], operationId: 'extras_webhooks_create' },
  })
  .delete('/extras/webhooks', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['extras'], operationId: 'extras_webhooks_bulk_delete' },
  })
  .patch('/extras/webhooks', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Webhook',
    response: { 200: 'Webhook' },
    detail: { tags: ['extras'], operationId: 'extras_webhooks_bulk_partial_update' },
  })
  .get('/extras/webhooks/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ExtrasModel.extras_webhooks_readParams,
    response: { 200: 'Webhook' },
    detail: { tags: ['extras'], operationId: 'extras_webhooks_read' },
  })
  .put('/extras/webhooks/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ExtrasModel.extras_webhooks_updateParams,
    body: 'Webhook',
    response: { 200: 'Webhook' },
    detail: { tags: ['extras'], operationId: 'extras_webhooks_update' },
  })
  .delete('/extras/webhooks/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ExtrasModel.extras_webhooks_deleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['extras'], operationId: 'extras_webhooks_delete' },
  })
  .patch('/extras/webhooks/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ExtrasModel.extras_webhooks_partial_updateParams,
    body: 'Webhook',
    response: { 200: 'Webhook' },
    detail: { tags: ['extras'], operationId: 'extras_webhooks_partial_update' },
  })
