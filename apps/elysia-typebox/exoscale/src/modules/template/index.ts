import { Elysia } from 'elysia'
import {
  OperationSchema,
  TemplateSchema,
  ZoneSchema,
  ZoneNameSchema,
} from '../../components/schemas'
import { TemplateModel } from './model'

export const template = new Elysia()
  .model({
    Operation: OperationSchema,
    Template: TemplateSchema,
    Zone: ZoneSchema,
    ZoneName: ZoneNameSchema,
  })
  .get('/template/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: TemplateModel.getTemplateParams,
    response: { 200: 'Template' },
    detail: {
      tags: ['template'],
      summary: 'Retrieve Template details',
      operationId: 'get-template',
    },
  })
  .put('/template/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TemplateModel.updateTemplateParams,
    body: TemplateModel.updateTemplateBody,
    response: { 200: 'Operation' },
    detail: {
      tags: ['template'],
      summary: 'Update template attributes',
      operationId: 'update-template',
    },
  })
  .post('/template/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TemplateModel.copyTemplateParams,
    body: TemplateModel.copyTemplateBody,
    response: { 200: 'Operation' },
    detail: {
      tags: ['template'],
      summary: 'Copy a Template from a zone to another',
      operationId: 'copy-template',
    },
  })
  .delete('/template/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: TemplateModel.deleteTemplateParams,
    response: { 200: 'Operation' },
    detail: { tags: ['template'], summary: 'Delete a Template', operationId: 'delete-template' },
  })
  .get('/template', ({ query }) => { throw new Error('Not implemented') }, {
    query: TemplateModel.listTemplatesQuery,
    response: { 200: TemplateModel.listTemplatesResponse200 },
    detail: { tags: ['template'], summary: 'List Templates', operationId: 'list-templates' },
  })
  .post('/template', ({ body }) => { throw new Error('Not implemented') }, {
    body: TemplateModel.registerTemplateBody,
    response: { 200: 'Operation' },
    detail: {
      tags: ['template'],
      summary: 'Register a Template',
      operationId: 'register-template',
    },
  })
