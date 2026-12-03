import { Elysia } from 'elysia'
import { MethodParameterSchema, MethodsSchema } from '../../components/schemas'
import { MethodsModel } from './model'

export const methods = new Elysia()
  .model({ MethodParameter: MethodParameterSchema, Methods: MethodsSchema })
  .get('/methods', () => { throw new Error('Not implemented') }, {
    response: { 200: MethodsModel.methodsResponse200 },
    detail: {
      tags: ['Techniques'],
      summary: 'List methods',
      description: 'Get all generic methods metadata',
      operationId: 'methods',
    },
  })
  .post('/methods/reload', () => { throw new Error('Not implemented') }, {
    response: { 200: MethodsModel.reloadMethodsResponse200 },
    detail: {
      tags: ['Techniques'],
      summary: 'Reload methods',
      description: 'Reload methods metadata from file system',
      operationId: 'reloadMethods',
    },
  })
