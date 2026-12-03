import { Elysia } from 'elysia'
import {
  HTTPValidationErrorSchema,
  ModelDictSchema,
  ModelRespSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { GetinactivemodelsModel } from './model'

export const getinactivemodels = new Elysia()
  .model({
    HTTPValidationError: HTTPValidationErrorSchema,
    ModelDict: ModelDictSchema,
    ModelResp: ModelRespSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/getInactiveModels', ({ query }) => { throw new Error('Not implemented') }, {
    query: GetinactivemodelsModel.getModelNamesAll_getInactiveModels_getQuery,
    response: { 200: 'ModelResp', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Static Data', 'Starter Plan Or Greater'],
      summary: 'Get a list of model names including discontinued models',
      description:
        'Get all model names including discontinued models. Because these models are no longer built, or have very poor market performance\nthey are not incuded in the normal getModels endpoint. Many users itterate through the model names with our new vehicle sales\nendpoints and waste some of their quota making self contradictory requests. This endpoint was created to aleviate the use case where\nsomeone requests information on new vehicle sales for a model that has not been sold new for a long, long, time. \n\nThese names are used as arguments for other endpoints. The names are generally not case sensitive\nwhen used with other endpoints, but it is best practice to use the names returned by this endpoint without changes.',
      operationId: 'getModelNamesAll_getInactiveModels_get',
    },
  })
