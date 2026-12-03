import { Elysia, t } from 'elysia'
import {
  MetadataSchema,
  TransactionalTemplateWarningSchema,
  TransactionalTemplatesTemplateLeanSchema,
  TransactionalTemplatesVersionOutputLeanSchema,
  TransactionalTemplateSchema,
  TransactionalTemplateVersionCreateSchema,
  TransactionalTemplateVersionOutputSchema,
} from '../../components/schemas'
import { TemplatesModel } from './model'

export const templates = new Elysia()
  .model({
    Metadata: MetadataSchema,
    TransactionalTemplateWarning: TransactionalTemplateWarningSchema,
    TransactionalTemplatesTemplateLean: TransactionalTemplatesTemplateLeanSchema,
    TransactionalTemplatesVersionOutputLean: TransactionalTemplatesVersionOutputLeanSchema,
    TransactionalTemplate: TransactionalTemplateSchema,
    TransactionalTemplateVersionCreate: TransactionalTemplateVersionCreateSchema,
    TransactionalTemplateVersionOutput: TransactionalTemplateVersionOutputSchema,
  })
  .get('/templates', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: TemplatesModel.GET_templatesQuery,
    headers: TemplatesModel.GET_templatesHeaders,
    response: {
      200: TemplatesModel.GET_templatesResponse200,
      400: TemplatesModel.GET_templatesResponse400,
    },
    detail: {
      tags: ['Transactional Templates'],
      summary: 'Retrieve paged transactional templates.',
      description: '**This endpoint allows you to retrieve all transactional templates.**',
      operationId: 'GET_templates',
      security: [{ Authorization: [] }],
    },
  })
  .post('/templates', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: TemplatesModel.POST_templatesHeaders,
    body: TemplatesModel.POST_templatesBody,
    response: { 201: 'TransactionalTemplate' },
    detail: {
      tags: ['Transactional Templates'],
      summary: 'Create a transactional template.',
      description: '**This endpoint allows you to create a transactional template.**',
      operationId: 'POST_templates',
      security: [{ Authorization: [] }],
    },
  })
  .get('/templates/:template_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TemplatesModel.GETTemplatesTemplateIdParams,
    headers: TemplatesModel.GETTemplatesTemplateIdHeaders,
    response: { 200: 'TransactionalTemplate' },
    detail: {
      tags: ['Transactional Templates'],
      summary: 'Retrieve a single transactional template.',
      description: '**This endpoint allows you to retrieve a single transactional template.**',
      operationId: 'GET_templates-template_id',
      security: [{ Authorization: [] }],
    },
  })
  .post('/templates/:template_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: TemplatesModel.POSTTemplatesTemplateIdParams,
    headers: TemplatesModel.POSTTemplatesTemplateIdHeaders,
    body: TemplatesModel.POSTTemplatesTemplateIdBody,
    response: { 201: 'TransactionalTemplate' },
    detail: {
      tags: ['Transactional Templates'],
      summary: 'Duplicate a transactional template.',
      description: '**This endpoint allows you to duplicate a transactional template.**',
      operationId: 'POST_templates-template_id',
      security: [{ Authorization: [] }],
    },
  })
  .delete('/templates/:template_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TemplatesModel.DELETETemplatesTemplateIdParams,
    headers: TemplatesModel.DELETETemplatesTemplateIdHeaders,
    response: { 204: TemplatesModel.DELETETemplatesTemplateIdResponse204 },
    detail: {
      tags: ['Transactional Templates'],
      summary: 'Delete a template.',
      description: '**This endpoint allows you to delete a transactional template.**',
      operationId: 'DELETE_templates-template_id',
      security: [{ Authorization: [] }],
    },
  })
  .patch('/templates/:template_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: TemplatesModel.PATCHTemplatesTemplateIdParams,
    headers: TemplatesModel.PATCHTemplatesTemplateIdHeaders,
    body: TemplatesModel.PATCHTemplatesTemplateIdBody,
    response: { 200: 'TransactionalTemplate' },
    detail: {
      tags: ['Transactional Templates'],
      summary: 'Edit a transactional template.',
      description:
        '**This endpoint allows you to edit the name of a transactional template.**\n\nTo edit the template itself, [create a new transactional template version](https://sendgrid.api-docs.io/v3.0/transactional-templates-versions/create-a-new-transactional-template-version).',
      operationId: 'PATCH_templates-template_id',
      security: [{ Authorization: [] }],
    },
  })
  .post('/templates/:template_id/versions', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: TemplatesModel.POSTTemplatesTemplateIdVersionsParams,
    headers: TemplatesModel.POSTTemplatesTemplateIdVersionsHeaders,
    body: 'TransactionalTemplateVersionCreate',
    response: { 201: 'TransactionalTemplateVersionOutput' },
    detail: {
      tags: ['Transactional Templates Versions'],
      summary: 'Create a new transactional template version.',
      description: '**This endpoint allows you to create a new version of a template.**',
      operationId: 'POST_templates-template_id-versions',
      security: [{ Authorization: [] }],
    },
  })
  .get('/templates/:template_id/versions/:version_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TemplatesModel.GETTemplatesTemplateIdVersionsVersionIdParams,
    headers: TemplatesModel.GETTemplatesTemplateIdVersionsVersionIdHeaders,
    response: { 200: 'TransactionalTemplateVersionOutput' },
    detail: {
      tags: ['Transactional Templates Versions'],
      summary: 'Retrieve a specific transactional template version.',
      description: '**This endpoint allows you to retrieve a specific version of a template.**',
      operationId: 'GET_templates-template_id-versions-version_id',
      security: [{ Authorization: [] }],
    },
  })
  .delete('/templates/:template_id/versions/:version_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TemplatesModel.DELETETemplatesTemplateIdVersionsVersionIdParams,
    headers: TemplatesModel.DELETETemplatesTemplateIdVersionsVersionIdHeaders,
    response: { 204: t.Void() },
    detail: {
      tags: ['Transactional Templates Versions'],
      summary: 'Delete a transactional template version.',
      description: '**This endpoint allows you to delete a transactional template version.**',
      operationId: 'DELETE_templates-template_id-versions-version_id',
      security: [{ Authorization: [] }],
    },
  })
  .patch('/templates/:template_id/versions/:version_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: TemplatesModel.PATCHTemplatesTemplateIdVersionsVersionIdParams,
    headers: TemplatesModel.PATCHTemplatesTemplateIdVersionsVersionIdHeaders,
    body: 'TransactionalTemplateVersionCreate',
    response: { 200: 'TransactionalTemplateVersionOutput' },
    detail: {
      tags: ['Transactional Templates Versions'],
      summary: 'Edit a transactional template version.',
      description: '**This endpoint allows you to edit the content of your template version.**',
      operationId: 'PATCH_templates-template_id-versions-version_id',
      security: [{ Authorization: [] }],
    },
  })
  .post('/templates/:template_id/versions/:version_id/activate', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TemplatesModel.POSTTemplatesTemplateIdVersionsVersionIdActivateParams,
    headers: TemplatesModel.POSTTemplatesTemplateIdVersionsVersionIdActivateHeaders,
    response: { 200: 'TransactionalTemplateVersionOutput' },
    detail: {
      tags: ['Transactional Templates Versions'],
      summary: 'Activate a transactional template version.',
      description: '**This endpoint allows you to activate a version of one of your templates.**',
      operationId: 'POST_templates-template_id-versions-version_id-activate',
      security: [{ Authorization: [] }],
    },
  })
