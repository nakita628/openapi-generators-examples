import { Elysia, t } from 'elysia'
import { NewTemplateSchema, TemplateSchema, UpdateTemplateSchema } from '../../components/schemas'
import { TemplatesModel } from './model'

export const templates = new Elysia()
  .model({
    NewTemplate: NewTemplateSchema,
    Template: TemplateSchema,
    UpdateTemplate: UpdateTemplateSchema,
  })
  .get('/templates', ({ query }) => { throw new Error('Not implemented') }, {
    query: TemplatesModel.getTemplatesQuery,
    response: { 200: TemplatesModel.getTemplatesResponse200 },
    detail: {
      tags: ['Templates'],
      description: 'handles retrieval of templates',
      operationId: 'getTemplates',
    },
  })
  .post('/templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'NewTemplate',
    response: { 200: TemplatesModel.createTemplateResponse200 },
    detail: {
      tags: ['Templates'],
      description: 'handles template creation',
      operationId: 'createTemplate',
    },
  })
  .get('/templates/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TemplatesModel.getTemplateByIdParams,
    query: TemplatesModel.getTemplateByIdQuery,
    response: { 200: TemplatesModel.getTemplateByIdResponse200 },
    detail: {
      tags: ['Templates'],
      description: 'handles retrieval of templates',
      operationId: 'getTemplateById',
    },
  })
  .put('/templates/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TemplatesModel.updateTemplateByIdParams,
    body: 'UpdateTemplate',
    response: { 200: TemplatesModel.updateTemplateByIdResponse200 },
    detail: {
      tags: ['Templates'],
      description: 'handles template modification',
      operationId: 'updateTemplateById',
    },
  })
  .delete('/templates/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: TemplatesModel.deleteTemplateByIdParams,
    response: { 200: TemplatesModel.deleteTemplateByIdResponse200 },
    detail: {
      tags: ['Templates'],
      description: 'handles deletion of templates',
      operationId: 'deleteTemplateById',
    },
  })
  .post('/templates/preview', ({ body }) => { throw new Error('Not implemented') }, {
    body: TemplatesModel.previewTemplateBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Templates'],
      description: 'get the HTML preview of a template.',
      operationId: 'previewTemplate',
    },
  })
  .get('/templates/:id/preview', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TemplatesModel.previewTemplateByIdParams,
    body: TemplatesModel.previewTemplateByIdBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Templates'],
      description: 'renders the HTML preview of a template.',
      operationId: 'previewTemplateById',
    },
  })
  .put('/templates/:id/default', ({ params }) => { throw new Error('Not implemented') }, {
    params: TemplatesModel.setDefaultTemplateByIdParams,
    response: { 200: 'Template' },
    detail: {
      tags: ['Templates'],
      description: 'handles template modification.',
      operationId: 'setDefaultTemplateById',
    },
  })
