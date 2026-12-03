import { Elysia } from 'elysia'
import {
  FacilitySchema,
  FacilityPartialSchema,
  ProblemResponseSchema,
  ProblemResponsePartialSchema,
} from '../../components/schemas'
import { FacilitiesModel } from './model'

export const facilities = new Elysia()
  .model({
    Facility: FacilitySchema,
    FacilityPartial: FacilityPartialSchema,
    ProblemResponse: ProblemResponseSchema,
    ProblemResponsePartial: ProblemResponsePartialSchema,
  })
  .get('/facilities', ({ query }) => { throw new Error('Not implemented') }, {
    query: FacilitiesModel.facilities_listQuery,
    response: {
      200: FacilitiesModel.facilities_listResponse200,
      400: FacilitiesModel.facilities_listResponse400,
      401: FacilitiesModel.facilities_listResponse401,
      403: FacilitiesModel.facilities_listResponse403,
    },
    detail: {
      tags: ['facilities'],
      description: 'Get a (filtered) list of `facilities`.',
      operationId: 'facilities_list',
    },
  })
  .get('/facilities/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: FacilitiesModel.facilities_readParams,
    response: {
      200: FacilitiesModel.facilities_readResponse200,
      401: FacilitiesModel.facilities_readResponse401,
      403: FacilitiesModel.facilities_readResponse403,
      404: FacilitiesModel.facilities_readResponse404,
    },
    detail: {
      tags: ['facilities'],
      description: 'Retrieve a facility by id',
      operationId: 'facilities_read',
    },
  })
