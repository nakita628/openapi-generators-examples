import { Elysia } from 'elysia'
import {
  HTTPValidationErrorSchema,
  RegionRespSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { GetregionsModel } from './model'

export const getregions = new Elysia()
  .model({
    HTTPValidationError: HTTPValidationErrorSchema,
    RegionResp: RegionRespSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/getRegions', ({ query }) => { throw new Error('Not implemented') }, {
    query: GetregionsModel.getRegions_getRegions_getQuery,
    response: { 200: 'RegionResp', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Static Data', 'Starter Plan Or Greater'],
      summary: 'Get a list of region names',
      description:
        'Get region names. These names are used as arguments for other endpoints. The names are generally not case sensitive\nwhen used with other endpoints, but it is best practice to use the names returned by this endpoint without changes.',
      operationId: 'getRegions_getRegions_get',
    },
  })
