import { Elysia } from 'elysia'
import {
  CreateTemplateRequestSchema,
  CreateTemplateResponseSuccessSchema,
  DuplicateTemplateResponseSuccessSchema,
  ListTemplatesResponseSuccessSchema,
  PublishTemplateResponseSuccessSchema,
  RemoveTemplateResponseSuccessSchema,
  TemplateSchema,
  TemplateListItemSchema,
  TemplateVariableSchema,
  TemplateVariableInputSchema,
  UpdateTemplateOptionsSchema,
  UpdateTemplateResponseSuccessSchema,
} from '../../components/schemas'
import { TemplatesModel } from './model'

export const templates = new Elysia()
  .model({
    CreateTemplateRequest: CreateTemplateRequestSchema,
    CreateTemplateResponseSuccess: CreateTemplateResponseSuccessSchema,
    DuplicateTemplateResponseSuccess: DuplicateTemplateResponseSuccessSchema,
    ListTemplatesResponseSuccess: ListTemplatesResponseSuccessSchema,
    PublishTemplateResponseSuccess: PublishTemplateResponseSuccessSchema,
    RemoveTemplateResponseSuccess: RemoveTemplateResponseSuccessSchema,
    Template: TemplateSchema,
    TemplateListItem: TemplateListItemSchema,
    TemplateVariable: TemplateVariableSchema,
    TemplateVariableInput: TemplateVariableInputSchema,
    UpdateTemplateOptions: UpdateTemplateOptionsSchema,
    UpdateTemplateResponseSuccess: UpdateTemplateResponseSuccessSchema,
  })
  .get('/templates', ({ query }) => { throw new Error('Not implemented') }, {
    query: TemplatesModel.templatesListQuery,
    response: { 200: 'ListTemplatesResponseSuccess' },
    detail: {
      tags: ['Templates'],
      summary: 'Retrieve a list of templates',
      operationId: 'templates/list',
    },
  })
  .post('/templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateTemplateRequest',
    response: { 201: 'CreateTemplateResponseSuccess' },
    detail: { tags: ['Templates'], summary: 'Create a template', operationId: 'templates/create' },
  })
  .get('/templates/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: TemplatesModel.templatesGetParams,
    response: { 200: 'Template' },
    detail: {
      tags: ['Templates'],
      summary: 'Retrieve a single template',
      operationId: 'templates/get',
    },
  })
  .delete('/templates/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: TemplatesModel.templatesRemoveParams,
    response: { 200: 'RemoveTemplateResponseSuccess' },
    detail: {
      tags: ['Templates'],
      summary: 'Remove an existing template',
      operationId: 'templates/remove',
    },
  })
  .patch('/templates/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TemplatesModel.templatesUpdateParams,
    body: 'UpdateTemplateOptions',
    response: { 200: 'UpdateTemplateResponseSuccess' },
    detail: {
      tags: ['Templates'],
      summary: 'Update an existing template',
      operationId: 'templates/update',
    },
  })
  .post('/templates/:id/publish', ({ params }) => { throw new Error('Not implemented') }, {
    params: TemplatesModel.templatesPublishParams,
    response: { 200: 'PublishTemplateResponseSuccess' },
    detail: {
      tags: ['Templates'],
      summary: 'Publish a template',
      operationId: 'templates/publish',
    },
  })
  .post('/templates/:id/duplicate', ({ params }) => { throw new Error('Not implemented') }, {
    params: TemplatesModel.templatesDuplicateParams,
    response: { 200: 'DuplicateTemplateResponseSuccess' },
    detail: {
      tags: ['Templates'],
      summary: 'Duplicate a template',
      operationId: 'templates/duplicate',
    },
  })
