import { Elysia } from 'elysia'
import {
  DealershipDataSchema,
  DealershipDataPaginatedSchema,
  DealershipDataPaginatedRespSchema,
  HTTPValidationErrorSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { GetdealersbyregionModel } from './model'

export const getdealersbyregion = new Elysia()
  .model({
    DealershipData: DealershipDataSchema,
    DealershipDataPaginated: DealershipDataPaginatedSchema,
    DealershipDataPaginatedResp: DealershipDataPaginatedRespSchema,
    HTTPValidationError: HTTPValidationErrorSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/getDealersByRegion', ({ query }) => { throw new Error('Not implemented') }, {
    query: GetdealersbyregionModel.getDealers_getDealersByRegion_getQuery,
    response: { 200: 'DealershipDataPaginatedResp', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Dealership Data', 'Premium', 'Developer Plan Or Greater'],
      summary: 'Premium. Dealers in a region.',
      description:
        'Premium. Dealership information in a given region. Returns name, address, state, zipCode, and IDs. Results are paginated with up to 30 results per page.',
      operationId: 'getDealers_getDealersByRegion_get',
    },
  })
