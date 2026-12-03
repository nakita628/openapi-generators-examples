import { Elysia, t } from 'elysia'
import {
  CountSchema,
  DateCreatedSchema,
  DateFilterSchema,
  DateModifiedSchema,
  DeletedSchema,
  EngineSchema,
  ErrorSchema,
  FailureStatusCodeSchema,
  ListSchema,
  LobBaseSchema,
  MetadataSchema,
  ObjectSchema,
  ResourceDescriptionSchema,
  TemplateSchema,
  TemplateDeletionSchema,
  TemplateHtmlSchema,
  TemplateRequiredVarsSchema,
  TemplateUpdateSchema,
  TemplateVersionSchema,
  TemplateVersionDeletionSchema,
  TemplateVersionUpdatableSchema,
  TemplateVersionWritableSchema,
  TemplateWritableSchema,
  TmplIdSchema,
  VrsnIdSchema,
} from '../../components/schemas'
import { TemplatesModel } from './model'

export const templates = new Elysia()
  .model({
    Count: CountSchema,
    DateCreated: DateCreatedSchema,
    DateFilter: DateFilterSchema,
    DateModified: DateModifiedSchema,
    Deleted: DeletedSchema,
    Engine: EngineSchema,
    Error: ErrorSchema,
    FailureStatusCode: FailureStatusCodeSchema,
    List: ListSchema,
    LobBase: LobBaseSchema,
    Metadata: MetadataSchema,
    Object: ObjectSchema,
    ResourceDescription: ResourceDescriptionSchema,
    Template: TemplateSchema,
    TemplateDeletion: TemplateDeletionSchema,
    TemplateHtml: TemplateHtmlSchema,
    TemplateRequiredVars: TemplateRequiredVarsSchema,
    TemplateUpdate: TemplateUpdateSchema,
    TemplateVersion: TemplateVersionSchema,
    TemplateVersionDeletion: TemplateVersionDeletionSchema,
    TemplateVersionUpdatable: TemplateVersionUpdatableSchema,
    TemplateVersionWritable: TemplateVersionWritableSchema,
    TemplateWritable: TemplateWritableSchema,
    TmplId: TmplIdSchema,
    VrsnId: VrsnIdSchema,
  })
  .get('/templates/:tmpl_id/versions/:vrsn_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: TemplatesModel.template_version_retrieveParams,
    response: { 200: t.Void(), default: 'Error' },
    detail: {
      tags: ['Template Versions'],
      summary: 'Retrieve',
      description: 'Retrieves the template version with the given template and version ids.',
      operationId: 'template_version_retrieve',
    },
  })
  .post('/templates/:tmpl_id/versions/:vrsn_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TemplatesModel.template_version_updateParams,
    body: 'TemplateVersionUpdatable',
    response: { 200: t.Void(), default: 'Error' },
    detail: {
      tags: ['Template Versions'],
      summary: 'Update',
      description: 'Updates the template version with the given template and version ids.',
      operationId: 'template_version_update',
    },
  })
  .delete('/templates/:tmpl_id/versions/:vrsn_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: TemplatesModel.template_version_deleteParams,
    response: { 200: 'TemplateVersionDeletion', default: 'Error' },
    detail: {
      tags: ['Template Versions'],
      summary: 'Delete',
      description:
        "Permanently deletes a template version. A template's `published_version` can not be deleted.",
      operationId: 'template_version_delete',
    },
  })
  .get('/templates/:tmpl_id/versions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TemplatesModel.template_versions_listParams,
    query: TemplatesModel.template_versions_listQuery,
    response: { 200: TemplatesModel.template_versions_listResponse200, default: 'Error' },
    detail: {
      tags: ['Template Versions'],
      summary: 'List',
      description:
        'Returns a list of template versions for the given template ID. The template versions are sorted by creation date, with the most recently created appearing first.\n',
      operationId: 'template_versions_list',
    },
  })
  .post('/templates/:tmpl_id/versions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TemplatesModel.create_template_versionParams,
    body: 'TemplateVersionWritable',
    response: { 200: t.Void(), default: 'Error' },
    detail: {
      tags: ['Template Versions'],
      summary: 'Create',
      description: 'Creates a new template version attached to the specified template.',
      operationId: 'create_template_version',
    },
  })
  .get('/templates/:tmpl_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: TemplatesModel.template_retrieveParams,
    response: { 200: t.Void(), default: 'Error' },
    detail: {
      tags: ['Templates'],
      summary: 'Retrieve',
      description:
        'Retrieves the details of an existing template. You need only supply the unique template identifier that was returned upon template creation.',
      operationId: 'template_retrieve',
    },
  })
  .post('/templates/:tmpl_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TemplatesModel.template_updateParams,
    body: 'TemplateUpdate',
    response: { 200: t.Void(), default: 'Error' },
    detail: {
      tags: ['Templates'],
      summary: 'Update',
      description:
        "Updates the description and/or published version of the template with the given id. To update the template's html, create a new version of the template.",
      operationId: 'template_update',
    },
  })
  .delete('/templates/:tmpl_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: TemplatesModel.template_deleteParams,
    response: { 200: 'TemplateDeletion', default: 'Error' },
    detail: {
      tags: ['Templates'],
      summary: 'Delete',
      description:
        'Permanently deletes a template. Deleting a template also deletes its associated versions. Deleted templates can not be used to create postcard, letter, or check resources.',
      operationId: 'template_delete',
    },
  })
  .get('/templates', ({ query }) => { throw new Error('Not implemented') }, {
    query: TemplatesModel.templates_listQuery,
    response: { 200: TemplatesModel.templates_listResponse200, default: 'Error' },
    detail: {
      tags: ['Templates'],
      summary: 'List',
      description:
        'Returns a list of your templates. The templates are returned sorted by creation date, with the most recently created templates appearing first.',
      operationId: 'templates_list',
    },
  })
  .post('/templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TemplateWritable',
    response: { 200: t.Void(), default: 'Error' },
    detail: {
      tags: ['Templates'],
      summary: 'Create',
      description:
        'Creates a new template for use with the Print & Mail API. In Live mode, you can only have as many non-deleted templates as allotted in your current <a href="https://dashboard.lob.com/#/settings/editions" target="_blank">Print & Mail Edition</a>. If you attempt to create a template past your limit, you will receive a `403` error. There is no limit in Test mode.',
      operationId: 'create_template',
    },
  })
