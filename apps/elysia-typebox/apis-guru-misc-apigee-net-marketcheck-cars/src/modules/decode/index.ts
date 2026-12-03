import { Elysia } from 'elysia'
import { BuildSchema, ErrorSchema, NeoVINSchema } from '../../components/schemas'
import { DecodeModel } from './model'

export const decode = new Elysia()
  .model({ Build: BuildSchema, Error: ErrorSchema, NeoVIN: NeoVINSchema })
  .get('/decode/car/epi/:vin/specs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DecodeModel.decodeViaEPIParams,
    query: DecodeModel.decodeViaEPIQuery,
    response: { 200: 'Build', default: 'Error' },
    detail: {
      tags: ['VIN Decoder API'],
      summary: 'EPI VIN Decoder',
      description:
        "Get the basic information on specifications for a car identified by a valid VIN from EPI's decoder",
      operationId: 'decodeViaEPI',
    },
  })
  .get('/decode/car/neovin/:vin/specs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DecodeModel.decodeViaNeoVINParams,
    query: DecodeModel.decodeViaNeoVINQuery,
    response: { 200: 'NeoVIN', default: 'Error' },
    detail: {
      tags: ['VIN Decoder API'],
      summary: 'NeoVIN Decoder',
      description:
        'Get the basic information on specifications for a car identified by a valid VIN from NeoVIN decoder',
      operationId: 'decodeViaNeoVIN',
    },
  })
  .get('/decode/car/:vin/specs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DecodeModel.decodeParams,
    query: DecodeModel.decodeQuery,
    response: { 200: 'Build', default: 'Error' },
    detail: {
      tags: ['VIN Decoder API'],
      summary: 'VIN Decoder',
      description:
        'Get the basic information on specifications for a car identified by a valid VIN',
      operationId: 'decode',
    },
  })
