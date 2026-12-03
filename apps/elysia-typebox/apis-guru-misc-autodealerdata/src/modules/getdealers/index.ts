import { Elysia } from 'elysia'
import {
  DealershipDataSchema,
  DealershipDataRespSchema,
  HTTPValidationErrorSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { GetdealersModel } from './model'

export const getdealers = new Elysia()
  .model({
    DealershipData: DealershipDataSchema,
    DealershipDataResp: DealershipDataRespSchema,
    HTTPValidationError: HTTPValidationErrorSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/getDealers', ({ query }) => { throw new Error('Not implemented') }, {
    query: GetdealersModel.getDealers_getDealers_getQuery,
    response: { 200: 'DealershipDataResp', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Dealership Data', 'Premium', 'Developer Plan Or Greater'],
      summary: 'Premium. Dealers in a zip code.',
      description:
        'Premium. Dealership information in a given zip code using the first 4 digits. Returns name, address, state, zipCode, and IDs.\nFor example a call with the zip code 92701 would return dealers with zip codes in the range [92700, 92709]',
      operationId: 'getDealers_getDealers_get',
    },
  })
