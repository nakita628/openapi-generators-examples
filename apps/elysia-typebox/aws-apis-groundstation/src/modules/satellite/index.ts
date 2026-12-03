import { Elysia } from 'elysia'
import {
  DependencyExceptionSchema,
  EphemerisMetaDataSchema,
  EphemerisSourceSchema,
  GetSatelliteResponseSchema,
  GroundStationIdListSchema,
  GroundStationNameSchema,
  InvalidParameterExceptionSchema,
  ListSatellitesResponseSchema,
  PaginationTokenSchema,
  ResourceNotFoundExceptionSchema,
  SafeNameSchema,
  SatelliteListSchema,
  SatelliteListItemSchema,
  TimestampSchema,
  UuidSchema,
  NoradSatelliteIDSchema,
  SatelliteArnSchema,
} from '../../components/schemas'
import { SatelliteModel } from './model'

export const satellite = new Elysia()
  .model({
    DependencyException: DependencyExceptionSchema,
    EphemerisMetaData: EphemerisMetaDataSchema,
    EphemerisSource: EphemerisSourceSchema,
    GetSatelliteResponse: GetSatelliteResponseSchema,
    GroundStationIdList: GroundStationIdListSchema,
    GroundStationName: GroundStationNameSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ListSatellitesResponse: ListSatellitesResponseSchema,
    PaginationToken: PaginationTokenSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SafeName: SafeNameSchema,
    SatelliteList: SatelliteListSchema,
    SatelliteListItem: SatelliteListItemSchema,
    Timestamp: TimestampSchema,
    Uuid: UuidSchema,
    NoradSatelliteID: NoradSatelliteIDSchema,
    SatelliteArn: SatelliteArnSchema,
  })
  .get('/satellite/:satelliteId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SatelliteModel.GetSatelliteParams,
    headers: SatelliteModel.GetSatelliteHeaders,
    response: {
      200: 'GetSatelliteResponse',
      480: 'InvalidParameterException',
      481: 'DependencyException',
      482: 'ResourceNotFoundException',
    },
    detail: { tags: [], description: 'Returns a satellite.', operationId: 'GetSatellite' },
  })
  .get('/satellite', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: SatelliteModel.ListSatellitesQuery,
    headers: SatelliteModel.ListSatellitesHeaders,
    response: {
      200: 'ListSatellitesResponse',
      480: 'InvalidParameterException',
      481: 'DependencyException',
      482: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description: 'Returns a list of satellites.',
      operationId: 'ListSatellites',
    },
  })
