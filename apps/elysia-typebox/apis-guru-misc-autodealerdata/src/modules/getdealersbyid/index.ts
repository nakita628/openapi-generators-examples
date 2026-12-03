import { Elysia } from 'elysia'
import {
  DealershipDataSchema,
  DealershipDataRespSchema,
  HTTPValidationErrorSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { GetdealersbyidModel } from './model'

export const getdealersbyid = new Elysia()
  .model({
    DealershipData: DealershipDataSchema,
    DealershipDataResp: DealershipDataRespSchema,
    HTTPValidationError: HTTPValidationErrorSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/getDealersByID', ({ query }) => { throw new Error('Not implemented') }, {
    query: GetdealersbyidModel.getDealers_getDealersByID_getQuery,
    response: { 200: 'DealershipDataResp', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Dealership Data', 'Premium', 'Developer Plan Or Greater'],
      summary: 'Premium. Dealers by ID',
      description:
        'Premium. Dealership information using the internal ID. Returns name, address, state, zipCode, and ID for a single dealer in the same format as the /getDealers endpoint.\nDealer IDs are generally retrieved via the /getDealers or /getDealersByRegion endpoints.',
      operationId: 'getDealers_getDealersByID_get',
    },
  })
