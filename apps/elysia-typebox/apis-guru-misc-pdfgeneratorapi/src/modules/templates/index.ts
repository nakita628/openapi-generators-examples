import { Elysia } from 'elysia'
import {
  BatchDataSchema,
  ComponentSchema,
  DataSchema,
  TemplateSchema,
  TemplateDefinitionSchema,
  TemplateDefinitionNewSchema,
} from '../../components/schemas'
import { TemplatesModel } from './model'

export const templates = new Elysia()
  .model({
    BatchData: BatchDataSchema,
    Component: ComponentSchema,
    Data: DataSchema,
    Template: TemplateSchema,
    TemplateDefinition: TemplateDefinitionSchema,
    TemplateDefinitionNew: TemplateDefinitionNewSchema,
  })
  .get('/templates', () => { throw new Error('Not implemented') }, {
    response: {
      200: TemplatesModel.getTemplatesResponse200,
      401: TemplatesModel.getTemplatesResponse401,
      403: TemplatesModel.getTemplatesResponse403,
      404: TemplatesModel.getTemplatesResponse404,
      422: TemplatesModel.getTemplatesResponse422,
      500: TemplatesModel.getTemplatesResponse500,
    },
    detail: {
      tags: ['Templates'],
      summary: 'Get templates',
      description: 'Returns a list of templates available for the authenticated workspace',
      operationId: 'getTemplates',
    },
  })
  .post('/templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TemplateDefinitionNew',
    response: {
      200: TemplatesModel.createTemplateResponse200,
      401: TemplatesModel.createTemplateResponse401,
      403: TemplatesModel.createTemplateResponse403,
      404: TemplatesModel.createTemplateResponse404,
      422: TemplatesModel.createTemplateResponse422,
      500: TemplatesModel.createTemplateResponse500,
    },
    detail: {
      tags: ['Templates'],
      summary: 'Create template',
      description:
        'Creates a new template. If template configuration is not specified in the request body then an empty template is created. Template is placed to the workspace specified in authentication params. Template configuration must be sent in the request body.',
      operationId: 'createTemplate',
    },
  })
  .post('/templates/output', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: TemplatesModel.mergeTemplatesQuery,
    body: 'BatchData',
    response: {
      200: TemplatesModel.mergeTemplatesResponse200,
      401: TemplatesModel.mergeTemplatesResponse401,
      403: TemplatesModel.mergeTemplatesResponse403,
      404: TemplatesModel.mergeTemplatesResponse404,
      422: TemplatesModel.mergeTemplatesResponse422,
      500: TemplatesModel.mergeTemplatesResponse500,
    },
    detail: {
      tags: ['Documents'],
      summary: 'Generate document (multiple templates)',
      description:
        'Allows to merge multiples template with data and returns base64 encoded document or public URL to a document. NB! When the public URL option is used, the document is stored for 30 days and automatically deleted.',
      operationId: 'mergeTemplates',
    },
  })
  .get('/templates/templateId', ({ query }) => { throw new Error('Not implemented') }, {
    query: TemplatesModel.getTemplateQuery,
    response: {
      200: TemplatesModel.getTemplateResponse200,
      401: TemplatesModel.getTemplateResponse401,
      403: TemplatesModel.getTemplateResponse403,
      404: TemplatesModel.getTemplateResponse404,
      422: TemplatesModel.getTemplateResponse422,
      500: TemplatesModel.getTemplateResponse500,
    },
    detail: {
      tags: ['Templates'],
      summary: 'Get template',
      description: 'Returns template configuration',
      operationId: 'getTemplate',
    },
  })
  .put('/templates/templateId', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: TemplatesModel.updateTemplateQuery,
    body: 'TemplateDefinitionNew',
    response: {
      200: TemplatesModel.updateTemplateResponse200,
      401: TemplatesModel.updateTemplateResponse401,
      403: TemplatesModel.updateTemplateResponse403,
      404: TemplatesModel.updateTemplateResponse404,
      422: TemplatesModel.updateTemplateResponse422,
      500: TemplatesModel.updateTemplateResponse500,
    },
    detail: {
      tags: ['Templates'],
      summary: 'Update template',
      description:
        'Updates template configuration. The template configuration for pages and layout must be complete as the entire configuration is replaced and not merged.',
      operationId: 'updateTemplate',
    },
  })
  .delete('/templates/templateId', ({ query }) => { throw new Error('Not implemented') }, {
    query: TemplatesModel.deleteTemplateQuery,
    response: {
      200: TemplatesModel.deleteTemplateResponse200,
      401: TemplatesModel.deleteTemplateResponse401,
      403: TemplatesModel.deleteTemplateResponse403,
      404: TemplatesModel.deleteTemplateResponse404,
      422: TemplatesModel.deleteTemplateResponse422,
      500: TemplatesModel.deleteTemplateResponse500,
    },
    detail: {
      tags: ['Templates'],
      summary: 'Delete template',
      description: 'Deletes the template from workspace',
      operationId: 'deleteTemplate',
    },
  })
  .post('/templates/templateId/copy', ({ query }) => { throw new Error('Not implemented') }, {
    query: TemplatesModel.copyTemplateQuery,
    response: {
      200: TemplatesModel.copyTemplateResponse200,
      401: TemplatesModel.copyTemplateResponse401,
      403: TemplatesModel.copyTemplateResponse403,
      404: TemplatesModel.copyTemplateResponse404,
      422: TemplatesModel.copyTemplateResponse422,
      500: TemplatesModel.copyTemplateResponse500,
    },
    detail: {
      tags: ['Templates'],
      summary: 'Copy template',
      description:
        'Creates a copy of a template to the workspace specified in authentication parameters.',
      operationId: 'copyTemplate',
    },
  })
  .post('/templates/templateId/editor', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: TemplatesModel.getEditorUrlQuery,
    body: TemplatesModel.getEditorUrlBody,
    response: {
      200: TemplatesModel.getEditorUrlResponse200,
      401: TemplatesModel.getEditorUrlResponse401,
      403: TemplatesModel.getEditorUrlResponse403,
      404: TemplatesModel.getEditorUrlResponse404,
      422: TemplatesModel.getEditorUrlResponse422,
      500: TemplatesModel.getEditorUrlResponse500,
    },
    detail: {
      tags: ['Templates'],
      summary: 'Open editor',
      description:
        'Returns an unique URL which you can use to redirect your user to the editor from your application or use the generated URL as iframe source to show the editor within your application.\n',
      operationId: 'getEditorUrl',
    },
  })
  .post('/templates/templateId/output', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: TemplatesModel.mergeTemplateQuery,
    body: 'Data',
    response: {
      200: TemplatesModel.mergeTemplateResponse200,
      401: TemplatesModel.mergeTemplateResponse401,
      403: TemplatesModel.mergeTemplateResponse403,
      404: TemplatesModel.mergeTemplateResponse404,
      422: TemplatesModel.mergeTemplateResponse422,
      500: TemplatesModel.mergeTemplateResponse500,
    },
    detail: {
      tags: ['Documents'],
      summary: 'Generate document',
      description:
        'Merges template with data and returns base64 encoded document or a public URL to a document. You can send json encoded data in request body or a public URL to your json file as the data parameter. NB! When the public URL option is used, the document is stored for 30 days and automatically deleted.',
      operationId: 'mergeTemplate',
    },
  })
