import { Elysia } from 'elysia'
import {
  CallerNameSchema,
  CarrierSchema,
  ErrorSchema,
  ErrorsSchema,
  NumberLookupRecordSchema,
  PortabilitySchema,
} from '../../components/schemas'
import { NumberLookupModel } from './model'

export const numberLookup = new Elysia()
  .model({
    CallerName: CallerNameSchema,
    Carrier: CarrierSchema,
    Error: ErrorSchema,
    Errors: ErrorsSchema,
    NumberLookupRecord: NumberLookupRecordSchema,
    Portability: PortabilitySchema,
  })
  .get('/number_lookup/:phone_number', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NumberLookupModel.NumberLookupParams,
    query: NumberLookupModel.NumberLookupQuery,
    response: { 200: NumberLookupModel.NumberLookupResponse200, 422: 'Errors', default: 'Errors' },
    detail: {
      tags: ['Number Lookup'],
      summary: 'Lookup phone number data',
      description: 'Returns information about the provided phone number.',
      operationId: 'NumberLookup',
    },
  })
