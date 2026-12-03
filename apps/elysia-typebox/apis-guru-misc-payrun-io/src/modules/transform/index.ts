import { Elysia, t } from 'elysia'
import { ErrorModelSchema, TransformDefinitionSchema } from '../../components/schemas'
import { TransformModel } from './model'

export const transform = new Elysia()
  .model({ ErrorModel: ErrorModelSchema, TransformDefinition: TransformDefinitionSchema })
  .get('/Transform/:TransformDefinitionId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TransformModel.GetTransformDefinitionFromApplicationParams,
    headers: TransformModel.GetTransformDefinitionFromApplicationHeaders,
    response: {
      200: 'TransformDefinition',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Reports'],
      summary: 'Get the transform definition',
      description: 'Returns the specified transform definition from the authroised application',
      operationId: 'GetTransformDefinitionFromApplication',
    },
  })
  .put('/Transform/:TransformDefinitionId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: TransformModel.PutTransformDefinitionParams,
    headers: TransformModel.PutTransformDefinitionHeaders,
    body: 'TransformDefinition',
    response: {
      200: 'TransformDefinition',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Reports'],
      summary: 'Updates a transform definition',
      description: 'Updates the existing specified transform definition object',
      operationId: 'PutTransformDefinition',
    },
  })
  .delete('/Transform/:TransformDefinitionId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TransformModel.DeleteTransformDefinitionParams,
    headers: TransformModel.DeleteTransformDefinitionHeaders,
    response: {
      204: t.Void(),
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Reports'],
      summary: 'Deletes a transform definition',
      description: 'Delete the specified transform definition',
      operationId: 'DeleteTransformDefinition',
    },
  })
