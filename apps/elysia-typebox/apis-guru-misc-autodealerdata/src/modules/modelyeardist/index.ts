import { Elysia } from 'elysia'
import {
  HTTPValidationErrorSchema,
  ModelYearDistEntrySchema,
  ModelYearDistRespSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { ModelyeardistModel } from './model'

export const modelyeardist = new Elysia()
  .model({
    HTTPValidationError: HTTPValidationErrorSchema,
    ModelYearDistEntry: ModelYearDistEntrySchema,
    ModelYearDistResp: ModelYearDistRespSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/modelYearDist', ({ query }) => { throw new Error('Not implemented') }, {
    query: ModelyeardistModel.getModelUsedDist_modelYearDist_getQuery,
    response: { 200: 'ModelYearDistResp', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Sales Data', 'Starter Plan Or Greater'],
      summary: 'Used market share of model year by model',
      description:
        'Market share of used vehicles over the last 45 days by model and year. All values are relative to vehicles of the same model.\nFor example: a percentOfMarket value of 25, year of 2017, and modelName of Camry means that 25% of used Camrys on the market \nin the given region over the last 45 days were from the 2017 model year.',
      operationId: 'getModelUsedDist_modelYearDist_get',
    },
  })
