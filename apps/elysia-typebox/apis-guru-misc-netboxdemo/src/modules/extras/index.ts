import { Elysia, t } from 'elysia'
import {
  ConfigContextSchema,
  ExportTemplateSchema,
  GraphSchema,
  ImageAttachmentSchema,
  NestedClusterSchema,
  NestedClusterGroupSchema,
  NestedDeviceRoleSchema,
  NestedPlatformSchema,
  NestedRegionSchema,
  NestedSiteSchema,
  NestedTenantSchema,
  NestedTenantGroupSchema,
  NestedUserSchema,
  ObjectChangeSchema,
  TagSchema,
  WritableConfigContextSchema,
  WritableExportTemplateSchema,
} from '../../components/schemas'
import { ExtrasModel } from './model'

export const extras = new Elysia()
  .model({
    ConfigContext: ConfigContextSchema,
    ExportTemplate: ExportTemplateSchema,
    Graph: GraphSchema,
    ImageAttachment: ImageAttachmentSchema,
    NestedCluster: NestedClusterSchema,
    NestedClusterGroup: NestedClusterGroupSchema,
    NestedDeviceRole: NestedDeviceRoleSchema,
    NestedPlatform: NestedPlatformSchema,
    NestedRegion: NestedRegionSchema,
    NestedSite: NestedSiteSchema,
    NestedTenant: NestedTenantSchema,
    NestedTenantGroup: NestedTenantGroupSchema,
    NestedUser: NestedUserSchema,
    ObjectChange: ObjectChangeSchema,
    Tag: TagSchema,
    WritableConfigContext: WritableConfigContextSchema,
    WritableExportTemplate: WritableExportTemplateSchema,
  })
  .get('/extras/_custom_field_choices', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['extras'], operationId: 'extras__custom_field_choices_list' },
  })
  .get('/extras/_custom_field_choices/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ExtrasModel.extras__custom_field_choices_readParams,
    response: { 200: t.Void() },
    detail: { tags: ['extras'], operationId: 'extras__custom_field_choices_read' },
  })
  .get('/extras/config-contexts', ({ query }) => { throw new Error('Not implemented') }, {
    query: ExtrasModel.extrasConfigContextsListQuery,
    response: { 200: ExtrasModel.extrasConfigContextsListResponse200 },
    detail: {
      tags: ['extras'],
      description: 'Call to super to allow for caching',
      operationId: 'extras_config-contexts_list',
    },
  })
  .post('/extras/config-contexts', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableConfigContext',
    response: { 201: 'ConfigContext' },
    detail: { tags: ['extras'], operationId: 'extras_config-contexts_create' },
  })
  .get('/extras/config-contexts/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ExtrasModel.extrasConfigContextsReadParams,
    response: { 200: 'ConfigContext' },
    detail: {
      tags: ['extras'],
      description: 'Call to super to allow for caching',
      operationId: 'extras_config-contexts_read',
    },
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
  .get('/extras/export-templates', ({ query }) => { throw new Error('Not implemented') }, {
    query: ExtrasModel.extrasExportTemplatesListQuery,
    response: { 200: ExtrasModel.extrasExportTemplatesListResponse200 },
    detail: {
      tags: ['extras'],
      description: 'Call to super to allow for caching',
      operationId: 'extras_export-templates_list',
    },
  })
  .post('/extras/export-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableExportTemplate',
    response: { 201: 'ExportTemplate' },
    detail: { tags: ['extras'], operationId: 'extras_export-templates_create' },
  })
  .get('/extras/export-templates/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ExtrasModel.extrasExportTemplatesReadParams,
    response: { 200: 'ExportTemplate' },
    detail: {
      tags: ['extras'],
      description: 'Call to super to allow for caching',
      operationId: 'extras_export-templates_read',
    },
  })
  .put('/extras/export-templates/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ExtrasModel.extrasExportTemplatesUpdateParams,
    body: 'WritableExportTemplate',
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
    body: 'WritableExportTemplate',
    response: { 200: 'ExportTemplate' },
    detail: { tags: ['extras'], operationId: 'extras_export-templates_partial_update' },
  })
  .get('/extras/graphs', ({ query }) => { throw new Error('Not implemented') }, {
    query: ExtrasModel.extras_graphs_listQuery,
    response: { 200: ExtrasModel.extras_graphs_listResponse200 },
    detail: {
      tags: ['extras'],
      description: 'Call to super to allow for caching',
      operationId: 'extras_graphs_list',
    },
  })
  .post('/extras/graphs', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Graph',
    response: { 201: 'Graph' },
    detail: { tags: ['extras'], operationId: 'extras_graphs_create' },
  })
  .get('/extras/graphs/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ExtrasModel.extras_graphs_readParams,
    response: { 200: 'Graph' },
    detail: {
      tags: ['extras'],
      description: 'Call to super to allow for caching',
      operationId: 'extras_graphs_read',
    },
  })
  .put('/extras/graphs/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ExtrasModel.extras_graphs_updateParams,
    body: 'Graph',
    response: { 200: 'Graph' },
    detail: { tags: ['extras'], operationId: 'extras_graphs_update' },
  })
  .delete('/extras/graphs/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ExtrasModel.extras_graphs_deleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['extras'], operationId: 'extras_graphs_delete' },
  })
  .patch('/extras/graphs/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ExtrasModel.extras_graphs_partial_updateParams,
    body: 'Graph',
    response: { 200: 'Graph' },
    detail: { tags: ['extras'], operationId: 'extras_graphs_partial_update' },
  })
  .get('/extras/image-attachments', ({ query }) => { throw new Error('Not implemented') }, {
    query: ExtrasModel.extrasImageAttachmentsListQuery,
    response: { 200: ExtrasModel.extrasImageAttachmentsListResponse200 },
    detail: {
      tags: ['extras'],
      description: 'Call to super to allow for caching',
      operationId: 'extras_image-attachments_list',
    },
  })
  .post('/extras/image-attachments', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ImageAttachment',
    response: { 201: 'ImageAttachment' },
    detail: { tags: ['extras'], operationId: 'extras_image-attachments_create' },
  })
  .get('/extras/image-attachments/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ExtrasModel.extrasImageAttachmentsReadParams,
    response: { 200: 'ImageAttachment' },
    detail: {
      tags: ['extras'],
      description: 'Call to super to allow for caching',
      operationId: 'extras_image-attachments_read',
    },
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
        'Run a Report and create a new ReportResult, overwriting any previous result for the Report.',
      operationId: 'extras_reports_run',
    },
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
    detail: {
      tags: ['extras'],
      description: 'Call to super to allow for caching',
      operationId: 'extras_tags_list',
    },
  })
  .post('/extras/tags', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Tag',
    response: { 201: 'Tag' },
    detail: { tags: ['extras'], operationId: 'extras_tags_create' },
  })
  .get('/extras/tags/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ExtrasModel.extras_tags_readParams,
    response: { 200: 'Tag' },
    detail: {
      tags: ['extras'],
      description: 'Call to super to allow for caching',
      operationId: 'extras_tags_read',
    },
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
