import { Elysia } from 'elysia'
import {
  AuthenticationErrorSchema,
  ErrorSchema,
  InvalidRequestSchema,
  SubmissionSchema,
  SubmissionActionSchema,
  SubmissionDataRequestSchema,
} from '../../components/schemas'
import { TemplatesModel } from './model'

export const templates = new Elysia()
  .model({
    AuthenticationError: AuthenticationErrorSchema,
    Error: ErrorSchema,
    InvalidRequest: InvalidRequestSchema,
    Submission: SubmissionSchema,
    SubmissionAction: SubmissionActionSchema,
    SubmissionDataRequest: SubmissionDataRequestSchema,
  })
  .get('/templates', ({ query }) => { throw new Error('Not implemented') }, {
    query: TemplatesModel.listTemplatesQuery,
    response: {
      200: TemplatesModel.listTemplatesResponse200,
      401: 'AuthenticationError',
      404: 'Error',
    },
    detail: {
      tags: ['PDF'],
      summary: 'Get a list of all templates',
      operationId: 'listTemplates',
      security: [{ api_token_basic: [] }],
    },
  })
  .post('/templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: TemplatesModel.createPDFTemplateBody,
    response: { 201: TemplatesModel.createPDFTemplateResponse201, 401: 'AuthenticationError' },
    detail: {
      tags: ['PDF'],
      summary: 'Create a new PDF template with a form POST file upload',
      operationId: 'createPDFTemplate',
      security: [{ api_token_basic: [] }],
    },
  })
  .get('/templates/:template_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: TemplatesModel.getTemplateParams,
    response: {
      200: TemplatesModel.getTemplateResponse200,
      401: 'AuthenticationError',
      404: 'Error',
    },
    detail: {
      tags: ['PDF'],
      summary: 'Check the status of an uploaded template',
      operationId: 'getTemplate',
      security: [{ api_token_basic: [] }],
    },
  })
  .put('/templates/:template_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TemplatesModel.updateTemplateParams,
    body: TemplatesModel.updateTemplateBody,
    response: { 200: TemplatesModel.updateTemplateResponse200 },
    detail: {
      tags: ['PDF'],
      summary: 'Update a Template',
      operationId: 'updateTemplate',
      security: [{ api_token_basic: [] }],
    },
  })
  .put('/templates/:template_id/add_fields', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TemplatesModel.addFieldsToTemplateParams,
    body: TemplatesModel.addFieldsToTemplateBody,
    response: {
      200: TemplatesModel.addFieldsToTemplateResponse200,
      422: TemplatesModel.addFieldsToTemplateResponse422,
    },
    detail: {
      tags: ['PDF'],
      summary: 'Add new fields to a Template',
      operationId: 'addFieldsToTemplate',
      security: [{ api_token_basic: [] }],
    },
  })
  .post('/templates/:template_id/copy', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TemplatesModel.copyTemplateParams,
    body: TemplatesModel.copyTemplateBody,
    response: { 200: TemplatesModel.copyTemplateResponse200, 404: 'Error' },
    detail: {
      tags: ['PDF'],
      summary: 'Copy a Template',
      operationId: 'copyTemplate',
      security: [{ api_token_basic: [] }],
    },
  })
  .post('/templates/:template_id/move', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TemplatesModel.moveTemplateToFolderParams,
    body: TemplatesModel.moveTemplateToFolderBody,
    response: { 200: TemplatesModel.moveTemplateToFolderResponse200, 404: 'Error' },
    detail: {
      tags: ['PDF'],
      summary: 'Move Template to folder',
      operationId: 'moveTemplateToFolder',
      security: [{ api_token_basic: [] }],
    },
  })
  .get('/templates/:template_id/schema', ({ params }) => { throw new Error('Not implemented') }, {
    params: TemplatesModel.getTemplateSchemaParams,
    response: {
      200: TemplatesModel.getTemplateSchemaResponse200,
      401: 'AuthenticationError',
      404: 'Error',
    },
    detail: {
      tags: ['PDF'],
      summary: 'Fetch the JSON schema for a template',
      operationId: 'getTemplateSchema',
      security: [{ api_token_basic: [] }],
    },
  })
  .get('/templates/:template_id/submissions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TemplatesModel.getTemplatesByTemplate_idSubmissionsParams,
    query: TemplatesModel.getTemplatesByTemplate_idSubmissionsQuery,
    response: { 200: TemplatesModel.getTemplatesByTemplate_idSubmissionsResponse200, 404: 'Error' },
    detail: {
      tags: ['PDF'],
      summary: 'List all submissions for a given template',
      operationId: 'getTemplatesByTemplate_idSubmissions',
      security: [{ api_token_basic: [] }],
    },
  })
  .post('/templates/:template_id/submissions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TemplatesModel.generatePDFParams,
    body: TemplatesModel.generatePDFBody,
    response: {
      201: TemplatesModel.generatePDFResponse201,
      400: 'Error',
      401: 'AuthenticationError',
      422: 'InvalidRequest',
    },
    detail: {
      tags: ['PDF'],
      summary: 'Generates a new PDF',
      operationId: 'generatePDF',
      security: [{ api_token_basic: [] }],
    },
  })
  .post('/templates/:template_id/submissions/batch', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TemplatesModel.batchGeneratePdfV1Params,
    body: TemplatesModel.batchGeneratePdfV1Body,
    response: {
      201: TemplatesModel.batchGeneratePdfV1Response201,
      400: 'Error',
      401: 'AuthenticationError',
      422: TemplatesModel.batchGeneratePdfV1Response422,
    },
    detail: {
      tags: ['PDF'],
      summary: 'Generates multiple PDFs',
      operationId: 'batchGeneratePdfV1',
      security: [{ api_token_basic: [] }],
    },
  })
