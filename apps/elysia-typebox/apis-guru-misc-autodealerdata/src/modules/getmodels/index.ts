import { Elysia } from 'elysia'
import {
  HTTPValidationErrorSchema,
  ModelDictSchema,
  ModelRespSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { GetmodelsModel } from './model'

export const getmodels = new Elysia()
  .model({
    HTTPValidationError: HTTPValidationErrorSchema,
    ModelDict: ModelDictSchema,
    ModelResp: ModelRespSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/getModels', ({ query }) => { throw new Error('Not implemented') }, {
    query: GetmodelsModel.getModelNames_getModels_getQuery,
    response: { 200: 'ModelResp', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Static Data', 'Starter Plan Or Greater'],
      summary: 'Get a list of model names',
      description:
        'Get brand model names for currently active models. This endpoint does not return model names that have been discontinued or have \nsold less than 10 vehicles in the last month and a half.\n\nThese names are used as arguments for other endpoints. The names are generally not case sensitive\nwhen used with other endpoints, but it is best practice to use the names returned by this endpoint without changes.',
      operationId: 'getModelNames_getModels_get',
    },
  })
