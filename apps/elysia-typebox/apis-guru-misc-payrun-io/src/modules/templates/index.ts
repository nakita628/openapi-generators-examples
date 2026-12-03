import { Elysia } from 'elysia'
import { ErrorModelSchema, LinkCollectionSchema } from '../../components/schemas'
import { TemplatesModel } from './model'

export const templates = new Elysia()
  .model({ ErrorModel: ErrorModelSchema, LinkCollection: LinkCollectionSchema })
  .get('/Templates', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: TemplatesModel.GetTemplatesHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Templates'],
      summary: 'Get a list of all available data object tempaltes',
      description: 'Returns a collection of links to all the available data object templates',
      operationId: 'GetTemplates',
    },
  })
