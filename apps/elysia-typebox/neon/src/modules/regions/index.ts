import { Elysia } from 'elysia'
import {
  ActiveRegionsResponseSchema,
  ErrorCodeSchema,
  GeneralErrorSchema,
  RegionResponseSchema,
} from '../../components/schemas'
import { RegionsModel } from './model'

export const regions = new Elysia()
  .model({
    ActiveRegionsResponse: ActiveRegionsResponseSchema,
    ErrorCode: ErrorCodeSchema,
    GeneralError: GeneralErrorSchema,
    RegionResponse: RegionResponseSchema,
  })
  .get('/regions', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ActiveRegionsResponse', default: 'GeneralError' },
    detail: {
      tags: ['Region'],
      summary: 'Get current active regions',
      description: 'Retrieves the list of supported Neon regions\n',
      operationId: 'getActiveRegions',
    },
  })
