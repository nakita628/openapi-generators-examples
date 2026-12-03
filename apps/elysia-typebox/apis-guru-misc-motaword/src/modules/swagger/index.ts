import { Elysia, t } from 'elysia'
import { SwaggerModel } from './model'

export const swagger = new Elysia().get('/swagger', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: {
    tags: ['Static'],
    summary: 'OpenAPI YAML representation of our API',
    description: 'Get Swagger YAML',
    operationId: 'getSwaggerYaml',
  },
})
