import { Elysia, t } from 'elysia'
import { OpenapiJsonModel } from './model'

export const openapiJson = new Elysia().get('/openapi.json', () => { throw new Error('Not implemented') }, {
  response: { 200: OpenapiJsonModel.getOpenAPISpecJSONResponse200, 304: t.Void() },
  detail: {
    tags: ['server'],
    summary: 'Get the OpenAPI document (JSON)',
    description:
      'The bundled OpenAPI document of the running server version. Supports ETag revalidation.',
    operationId: 'getOpenAPISpecJSON',
  },
})
