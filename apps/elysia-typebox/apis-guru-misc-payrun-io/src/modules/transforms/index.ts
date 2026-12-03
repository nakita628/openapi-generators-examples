import { Elysia } from 'elysia'
import {
  ErrorModelSchema,
  LinkSchema,
  LinkCollectionSchema,
  TransformDefinitionSchema,
} from '../../components/schemas'
import { TransformsModel } from './model'

export const transforms = new Elysia()
  .model({
    ErrorModel: ErrorModelSchema,
    Link: LinkSchema,
    LinkCollection: LinkCollectionSchema,
    TransformDefinition: TransformDefinitionSchema,
  })
  .get('/Transforms', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: TransformsModel.GetTransformDefinitionsFromApplicationHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Reports'],
      summary: 'Gets all transform definitions',
      description: 'Get links to all saved transform definitions under authorised application',
      operationId: 'GetTransformDefinitionsFromApplication',
    },
  })
  .post('/Transforms', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: TransformsModel.PostTransformDefinitionHeaders,
    body: 'TransformDefinition',
    response: {
      201: 'Link',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Reports'],
      summary: 'Create a new transform definition',
      description: 'Creates a new transform defintion object',
      operationId: 'PostTransformDefinition',
    },
  })
