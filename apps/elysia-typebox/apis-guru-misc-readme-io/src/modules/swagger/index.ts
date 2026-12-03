import { Elysia, t } from 'elysia'
import { SwaggerModel } from './model'

export const swagger = new Elysia()
  .post('/swagger', ({ body }) => { throw new Error('Not implemented') }, {
    body: SwaggerModel.uploadSwaggerBody,
    response: { 201: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Swagger'],
      description:
        'DEPRECATED. Instead use https://docs.readme.com/developers/reference/api-specification#uploadapispecification to upload a Swagger file to ReadMe',
      operationId: 'uploadSwagger',
      security: [{ apiKey: [] }],
    },
  })
  .put('/swagger/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SwaggerModel.updateSwaggerParams,
    body: SwaggerModel.updateSwaggerBody,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Swagger'],
      description:
        'DEPRECATED. Instead, use https://docs.readme.com/developers/reference/api-specification#updateapispecification to update a Swagger file.',
      operationId: 'updateSwagger',
      security: [{ apiKey: [] }],
    },
  })
  .delete('/swagger/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SwaggerModel.deleteSwaggerParams,
    response: { 204: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Swagger'],
      description:
        'DEPRECATED. Instead, use https://docs.readme.com/developers/reference/api-specification#deleteapispecification to delete a Swagger file in ReadMe',
      operationId: 'deleteSwagger',
      security: [{ apiKey: [] }],
    },
  })
