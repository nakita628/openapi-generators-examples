import { Elysia } from 'elysia'
import { ClerkErrorSchema, ClerkErrorsSchema, TemplateSchema } from '../../components/schemas'
import { TemplatesModel } from './model'

export const templates = new Elysia()
  .model({ ClerkError: ClerkErrorSchema, ClerkErrors: ClerkErrorsSchema, Template: TemplateSchema })
  .get('/templates/:template_type', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TemplatesModel.GetTemplateListParams,
    query: TemplatesModel.GetTemplateListQuery,
    response: {
      200: TemplatesModel.GetTemplateListResponse200,
      400: 'ClerkErrors',
      401: 'ClerkErrors',
      422: 'ClerkErrors',
    },
    detail: {
      tags: ['Email & SMS Templates'],
      summary: 'List all templates',
      description:
        'Returns a list of all templates.\nThe templates are returned sorted by position.',
      operationId: 'GetTemplateList',
    },
  })
  .get('/templates/:template_type/:slug', ({ params }) => { throw new Error('Not implemented') }, {
    params: TemplatesModel.GetTemplateParams,
    response: { 200: 'Template', 400: 'ClerkErrors', 401: 'ClerkErrors', 404: 'ClerkErrors' },
    detail: {
      tags: ['Email & SMS Templates'],
      summary: 'Retrieve a template',
      description: 'Returns the details of a template',
      operationId: 'GetTemplate',
    },
  })
  .put('/templates/:template_type/:slug', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TemplatesModel.UpsertTemplateParams,
    body: TemplatesModel.UpsertTemplateBody,
    response: {
      200: 'Template',
      400: 'ClerkErrors',
      401: 'ClerkErrors',
      402: 'ClerkErrors',
      403: 'ClerkErrors',
      404: 'ClerkErrors',
      422: 'ClerkErrors',
      423: 'ClerkErrors',
      429: 'ClerkErrors',
    },
    detail: {
      tags: ['Email & SMS Templates'],
      summary: 'Update a template for a given type and slug',
      description: 'Updates the existing template of the given type and slug',
      operationId: 'UpsertTemplate',
    },
  })
  .post('/templates/:template_type/:slug/revert', ({ params }) => { throw new Error('Not implemented') }, {
    params: TemplatesModel.RevertTemplateParams,
    response: {
      200: 'Template',
      400: 'ClerkErrors',
      401: 'ClerkErrors',
      402: 'ClerkErrors',
      404: 'ClerkErrors',
    },
    detail: {
      tags: ['Email & SMS Templates'],
      summary: 'Revert a template',
      description: 'Reverts an updated template to its default state',
      operationId: 'RevertTemplate',
    },
  })
  .post('/templates/:template_type/:slug/preview', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TemplatesModel.PreviewTemplateParams,
    body: TemplatesModel.PreviewTemplateBody,
    response: {
      200: TemplatesModel.PreviewTemplateResponse200,
      400: 'ClerkErrors',
      401: 'ClerkErrors',
      404: 'ClerkErrors',
      422: 'ClerkErrors',
    },
    detail: {
      tags: ['Email & SMS Templates'],
      summary: 'Preview changes to a template',
      description: 'Returns a preview of a template for a given template_type, slug and body',
      operationId: 'PreviewTemplate',
    },
  })
  .post('/templates/:template_type/:slug/toggle_delivery', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TemplatesModel.ToggleTemplateDeliveryParams,
    body: TemplatesModel.ToggleTemplateDeliveryBody,
    response: {
      200: 'Template',
      400: 'ClerkErrors',
      401: 'ClerkErrors',
      404: 'ClerkErrors',
      423: 'ClerkErrors',
      429: 'ClerkErrors',
    },
    detail: {
      tags: ['Email & SMS Templates'],
      summary: 'Toggle the delivery by Clerk for a template of a given type and slug',
      description:
        'Toggles the delivery by Clerk for a template of a given type and slug.\nIf disabled, Clerk will not deliver the resulting email or SMS.\nThe app developer will need to listen to the `email.created` or `sms.created` webhooks in order to handle delivery themselves.',
      operationId: 'ToggleTemplateDelivery',
    },
  })
