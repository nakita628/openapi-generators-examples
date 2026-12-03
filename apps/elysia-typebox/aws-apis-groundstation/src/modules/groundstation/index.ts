import { Elysia } from 'elysia'
import {
  AWSRegionSchema,
  DependencyExceptionSchema,
  GroundStationDataSchema,
  GroundStationListSchema,
  GroundStationNameSchema,
  InvalidParameterExceptionSchema,
  ListGroundStationsResponseSchema,
  PaginationTokenSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { GroundstationModel } from './model'

export const groundstation = new Elysia()
  .model({
    AWSRegion: AWSRegionSchema,
    DependencyException: DependencyExceptionSchema,
    GroundStationData: GroundStationDataSchema,
    GroundStationList: GroundStationListSchema,
    GroundStationName: GroundStationNameSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ListGroundStationsResponse: ListGroundStationsResponseSchema,
    PaginationToken: PaginationTokenSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .get('/groundstation', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: GroundstationModel.ListGroundStationsQuery,
    headers: GroundstationModel.ListGroundStationsHeaders,
    response: {
      200: 'ListGroundStationsResponse',
      480: 'InvalidParameterException',
      481: 'DependencyException',
      482: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description: 'Returns a list of ground stations. ',
      operationId: 'ListGroundStations',
    },
  })
