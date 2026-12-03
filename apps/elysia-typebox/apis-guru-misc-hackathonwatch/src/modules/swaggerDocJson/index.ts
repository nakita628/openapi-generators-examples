import { Elysia, t } from 'elysia'
import { SwaggerDocJsonModel } from './model'

export const swaggerDocJson = new Elysia().get('/swagger_doc.json', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: {
    tags: ['swagger_doc'],
    summary: 'Swagger compatible API description',
    operationId: 'GET-swagger_doc---format-',
  },
})
