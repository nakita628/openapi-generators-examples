import { Elysia, t } from 'elysia'
import {
  EditableTemplateSchema,
  PaginationSchema,
  ReferenceSchema,
  RenderedTemplateSchema,
  StatusUpdateTemplateInputSchema,
  TemplateSchema,
  UserReferenceSchema,
} from '../../components/schemas'
import { TemplatesModel } from './model'

export const templates = new Elysia()
  .model({
    EditableTemplate: EditableTemplateSchema,
    Pagination: PaginationSchema,
    Reference: ReferenceSchema,
    RenderedTemplate: RenderedTemplateSchema,
    StatusUpdateTemplateInput: StatusUpdateTemplateInputSchema,
    Template: TemplateSchema,
    UserReference: UserReferenceSchema,
  })
  .get('/templates', ({ query }) => { throw new Error('Not implemented') }, {
    query: TemplatesModel.getTemplatesQuery,
    response: {
      200: TemplatesModel.getTemplatesResponse200,
      400: TemplatesModel.getTemplatesResponse400,
      402: TemplatesModel.getTemplatesResponse402,
      403: TemplatesModel.getTemplatesResponse403,
      500: TemplatesModel.getTemplatesResponse500,
    },
    detail: {
      tags: ['Templates'],
      summary: 'List templates',
      description:
        'Get a list of all the template on an account\n\nScoped OAuth requires: `templates.read`\n',
      operationId: 'getTemplates',
    },
  })
  .post('/templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: TemplatesModel.createTemplateBody,
    response: {
      201: TemplatesModel.createTemplateResponse201,
      400: TemplatesModel.createTemplateResponse400,
      402: TemplatesModel.createTemplateResponse402,
      403: TemplatesModel.createTemplateResponse403,
      500: TemplatesModel.createTemplateResponse500,
    },
    detail: {
      tags: ['Templates'],
      summary: 'Create a template',
      description: 'Create a new template\n\nScoped OAuth requires: `templates.write`\n',
      operationId: 'createTemplate',
    },
  })
  .get('/templates/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: TemplatesModel.getTemplateParams,
    response: {
      200: TemplatesModel.getTemplateResponse200,
      400: TemplatesModel.getTemplateResponse400,
      402: TemplatesModel.getTemplateResponse402,
      403: TemplatesModel.getTemplateResponse403,
      404: TemplatesModel.getTemplateResponse404,
      500: TemplatesModel.getTemplateResponse500,
    },
    detail: {
      tags: ['Templates'],
      summary: 'Get a template',
      description:
        'Get a single template on the account\n\nScoped OAuth requires: `templates.read`\n',
      operationId: 'getTemplate',
    },
  })
  .put('/templates/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TemplatesModel.updateTemplateParams,
    body: TemplatesModel.updateTemplateBody,
    response: {
      200: TemplatesModel.updateTemplateResponse200,
      400: TemplatesModel.updateTemplateResponse400,
      402: TemplatesModel.updateTemplateResponse402,
      403: TemplatesModel.updateTemplateResponse403,
      404: TemplatesModel.updateTemplateResponse404,
      500: TemplatesModel.updateTemplateResponse500,
    },
    detail: {
      tags: ['Templates'],
      summary: 'Update a template',
      description: 'Update an existing template\n\nScoped OAuth requires: `templates.write`\n',
      operationId: 'updateTemplate',
    },
  })
  .delete('/templates/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: TemplatesModel.deleteTemplateParams,
    response: {
      204: t.Void(),
      400: TemplatesModel.deleteTemplateResponse400,
      402: TemplatesModel.deleteTemplateResponse402,
      403: TemplatesModel.deleteTemplateResponse403,
      404: TemplatesModel.deleteTemplateResponse404,
      500: TemplatesModel.deleteTemplateResponse500,
    },
    detail: {
      tags: ['Templates'],
      summary: 'Delete a template',
      description:
        'Delete a specific of templates on the account\n\nScoped OAuth requires: `templates.write`\n',
      operationId: 'deleteTemplate',
    },
  })
  .post('/templates/:id/render', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TemplatesModel.renderTemplateParams,
    body: TemplatesModel.renderTemplateBody,
    response: {
      200: 'RenderedTemplate',
      400: TemplatesModel.renderTemplateResponse400,
      402: TemplatesModel.renderTemplateResponse402,
      403: TemplatesModel.renderTemplateResponse403,
      404: TemplatesModel.renderTemplateResponse404,
      500: TemplatesModel.renderTemplateResponse500,
    },
    detail: {
      tags: ['Templates'],
      summary: 'Render a template',
      description:
        'Render a template. This endpoint has a variable request body depending on the template type. For the `status_update` template type, the caller will provide the incident id, and a status update message.\n\nScoped OAuth requires: `templates.read`\n',
      operationId: 'renderTemplate',
    },
  })
  .get('/templates/fields', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: TemplatesModel.getTemplateFieldsHeaders,
    response: {
      200: TemplatesModel.getTemplateFieldsResponse200,
      400: TemplatesModel.getTemplateFieldsResponse400,
      402: TemplatesModel.getTemplateFieldsResponse402,
      403: TemplatesModel.getTemplateFieldsResponse403,
      500: TemplatesModel.getTemplateFieldsResponse500,
    },
    detail: {
      tags: ['Templates'],
      summary: 'List template fields',
      description:
        'Get a list of fields that can be used on the account templates.\n\nScoped OAuth requires: `templates.read`\n',
      operationId: 'getTemplateFields',
    },
  })
