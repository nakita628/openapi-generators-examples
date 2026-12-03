import { Elysia } from 'elysia'
import { ErrorBaseSchema } from '../../components/schemas'
import { RootModel } from './model'

export const root = new Elysia()
  .model({ ErrorBase: ErrorBaseSchema })
  .get('/:path', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RootModel.customGetParams,
    query: RootModel.customGetQuery,
    response: {
      200: RootModel.customGetResponse200,
      400: 'ErrorBase',
      402: 'ErrorBase',
      403: 'ErrorBase',
      404: 'ErrorBase',
    },
    detail: {
      tags: ['search'],
      summary: 'Send requests to the Algolia REST API',
      description: 'This method lets you send requests to the Algolia REST API.',
      operationId: 'customGet',
    },
  })
  .put('/:path', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: RootModel.customPutParams,
    query: RootModel.customPutQuery,
    body: RootModel.customPutBody,
    response: {
      200: RootModel.customPutResponse200,
      400: 'ErrorBase',
      402: 'ErrorBase',
      403: 'ErrorBase',
      404: 'ErrorBase',
    },
    detail: {
      tags: ['search'],
      summary: 'Send requests to the Algolia REST API',
      description: 'This method lets you send requests to the Algolia REST API.',
      operationId: 'customPut',
    },
  })
  .post('/:path', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: RootModel.customPostParams,
    query: RootModel.customPostQuery,
    body: RootModel.customPostBody,
    response: {
      200: RootModel.customPostResponse200,
      400: 'ErrorBase',
      402: 'ErrorBase',
      403: 'ErrorBase',
      404: 'ErrorBase',
    },
    detail: {
      tags: ['search'],
      summary: 'Send requests to the Algolia REST API',
      description: 'This method lets you send requests to the Algolia REST API.',
      operationId: 'customPost',
    },
  })
  .delete('/:path', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RootModel.customDeleteParams,
    query: RootModel.customDeleteQuery,
    response: {
      200: RootModel.customDeleteResponse200,
      400: 'ErrorBase',
      402: 'ErrorBase',
      403: 'ErrorBase',
      404: 'ErrorBase',
    },
    detail: {
      tags: ['search'],
      summary: 'Send requests to the Algolia REST API',
      description: 'This method lets you send requests to the Algolia REST API.',
      operationId: 'customDelete',
    },
  })
