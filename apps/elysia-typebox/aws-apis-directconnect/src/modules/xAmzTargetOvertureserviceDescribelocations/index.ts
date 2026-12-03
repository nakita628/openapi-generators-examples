import { Elysia } from 'elysia'
import {
  AvailableMacSecPortSpeedsSchema,
  AvailablePortSpeedsSchema,
  DirectConnectClientExceptionSchema,
  DirectConnectServerExceptionSchema,
  LocationSchema,
  LocationCodeSchema,
  LocationListSchema,
  LocationNameSchema,
  LocationsSchema,
  PortSpeedSchema,
  ProviderListSchema,
  ProviderNameSchema,
  RegionSchema,
} from '../../components/schemas'
import { XAmzTargetOvertureserviceDescribelocationsModel } from './model'

export const xAmzTargetOvertureserviceDescribelocations = new Elysia()
  .model({
    AvailableMacSecPortSpeeds: AvailableMacSecPortSpeedsSchema,
    AvailablePortSpeeds: AvailablePortSpeedsSchema,
    DirectConnectClientException: DirectConnectClientExceptionSchema,
    DirectConnectServerException: DirectConnectServerExceptionSchema,
    Location: LocationSchema,
    LocationCode: LocationCodeSchema,
    LocationList: LocationListSchema,
    LocationName: LocationNameSchema,
    Locations: LocationsSchema,
    PortSpeed: PortSpeedSchema,
    ProviderList: ProviderListSchema,
    ProviderName: ProviderNameSchema,
    Region: RegionSchema,
  })
  .post('/#X-Amz-Target=OvertureService.DescribeLocations', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetOvertureserviceDescribelocationsModel.DescribeLocationsHeaders,
    response: {
      200: 'Locations',
      480: 'DirectConnectServerException',
      481: 'DirectConnectClientException',
    },
    detail: {
      tags: [],
      description:
        'Lists the Direct Connect locations in the current Amazon Web Services Region. These are the locations that can be selected when calling <a>CreateConnection</a> or <a>CreateInterconnect</a>.',
      operationId: 'DescribeLocations',
    },
  })
