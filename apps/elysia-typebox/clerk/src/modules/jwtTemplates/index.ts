import { Elysia } from 'elysia'
import {
  ClerkErrorSchema,
  ClerkErrorsSchema,
  DeletedObjectSchema,
  JWTTemplateSchema,
} from '../../components/schemas'
import { JwtTemplatesModel } from './model'

export const jwtTemplates = new Elysia()
  .model({
    ClerkError: ClerkErrorSchema,
    ClerkErrors: ClerkErrorsSchema,
    DeletedObject: DeletedObjectSchema,
    JWTTemplate: JWTTemplateSchema,
  })
  .get('/jwt_templates', ({ query }) => { throw new Error('Not implemented') }, {
    query: JwtTemplatesModel.ListJWTTemplatesQuery,
    response: { 200: JwtTemplatesModel.ListJWTTemplatesResponse200 },
    detail: {
      tags: ['JWT Templates'],
      summary: 'List all templates',
      operationId: 'ListJWTTemplates',
    },
  })
  .post('/jwt_templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: JwtTemplatesModel.CreateJWTTemplateBody,
    response: { 200: 'JWTTemplate', 400: 'ClerkErrors', 402: 'ClerkErrors', 422: 'ClerkErrors' },
    detail: {
      tags: ['JWT Templates'],
      summary: 'Create a JWT template',
      description: 'Create a new JWT template',
      operationId: 'CreateJWTTemplate',
    },
  })
  .get('/jwt_templates/:template_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: JwtTemplatesModel.GetJWTTemplateParams,
    response: { 200: 'JWTTemplate', 404: 'ClerkErrors' },
    detail: {
      tags: ['JWT Templates'],
      summary: 'Retrieve a template',
      description: 'Retrieve the details of a given JWT template',
      operationId: 'GetJWTTemplate',
    },
  })
  .delete('/jwt_templates/:template_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: JwtTemplatesModel.DeleteJWTTemplateParams,
    response: { 200: 'DeletedObject', 403: 'ClerkErrors', 404: 'ClerkErrors' },
    detail: {
      tags: ['JWT Templates'],
      summary: 'Delete a Template',
      operationId: 'DeleteJWTTemplate',
    },
  })
  .patch('/jwt_templates/:template_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: JwtTemplatesModel.UpdateJWTTemplateParams,
    body: JwtTemplatesModel.UpdateJWTTemplateBody,
    response: { 200: 'JWTTemplate', 400: 'ClerkErrors', 402: 'ClerkErrors', 422: 'ClerkErrors' },
    detail: {
      tags: ['JWT Templates'],
      summary: 'Update a JWT template',
      description: 'Updates an existing JWT template',
      operationId: 'UpdateJWTTemplate',
    },
  })
