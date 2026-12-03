import { Elysia, t } from 'elysia'
import { ApiSpecificationModel } from './model'

export const apiSpecification = new Elysia()
  .get('/api-specification', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiSpecificationModel.getAPISpecificationQuery,
    headers: ApiSpecificationModel.getAPISpecificationHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['API Specification'],
      description: 'Get API specification metadata',
      operationId: 'getAPISpecification',
      security: [{ apiKey: [] }],
    },
  })
  .post('/api-specification', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiSpecificationModel.uploadAPISpecificationHeaders,
    body: ApiSpecificationModel.uploadAPISpecificationBody,
    response: { 201: t.Void(), 400: t.Void() },
    detail: {
      tags: ['API Specification'],
      description:
        'Upload an API specification to ReadMe. Or, to use a newer solution see https://docs.readme.com/guides/docs/automatically-sync-api-specification-with-github',
      operationId: 'uploadAPISpecification',
      security: [{ apiKey: [] }],
    },
  })
  .put('/api-specification/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiSpecificationModel.updateAPISpecificationParams,
    body: ApiSpecificationModel.updateAPISpecificationBody,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['API Specification'],
      description: 'Update an API specification in ReadMe',
      operationId: 'updateAPISpecification',
      security: [{ apiKey: [] }],
    },
  })
  .delete('/api-specification/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiSpecificationModel.deleteAPISpecificationParams,
    response: { 204: t.Void(), 404: t.Void() },
    detail: {
      tags: ['API Specification'],
      description: 'Delete an API specification in ReadMe',
      operationId: 'deleteAPISpecification',
      security: [{ apiKey: [] }],
    },
  })
