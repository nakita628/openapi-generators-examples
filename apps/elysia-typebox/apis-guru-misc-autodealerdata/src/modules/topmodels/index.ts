import { Elysia } from 'elysia'
import {
  HTTPValidationErrorSchema,
  TopModelEntrySchema,
  TopModelRespSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { TopmodelsModel } from './model'

export const topmodels = new Elysia()
  .model({
    HTTPValidationError: HTTPValidationErrorSchema,
    TopModelEntry: TopModelEntrySchema,
    TopModelResp: TopModelRespSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/topModels', ({ query }) => { throw new Error('Not implemented') }, {
    query: TopmodelsModel.getTopModels_topModels_getQuery,
    response: { 200: 'TopModelResp', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Sales Data', 'Starter Plan Or Greater'],
      summary: 'Top models in a given region',
      description:
        "Sales ranking of different models by region over the last 45 days. \nThe <strong>percentOfTopSales</strong> value is the percent of the top seller the model represents. \n\nFor example: a value of 80% means that model sold 8 vehicles for every 10 of the top model sold.\n\nThe other fields represent the model percent of X. The <strong>brandMarketShare</strong> field is that brand's market share of the region\nover the report's time interval.",
      operationId: 'getTopModels_topModels_get',
    },
  })
