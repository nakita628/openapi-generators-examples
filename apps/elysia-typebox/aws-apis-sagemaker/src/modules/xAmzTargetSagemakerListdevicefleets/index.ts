import { Elysia } from 'elysia'
import {
  DeviceFleetArnSchema,
  DeviceFleetSummariesSchema,
  DeviceFleetSummarySchema,
  EntityNameSchema,
  ListDeviceFleetsRequestSchema,
  ListDeviceFleetsResponseSchema,
  ListDeviceFleetsSortBySchema,
  ListMaxResultsSchema,
  NameContainsSchema,
  NextTokenSchema,
  SortOrderSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerListdevicefleetsModel } from './model'

export const xAmzTargetSagemakerListdevicefleets = new Elysia()
  .model({
    DeviceFleetArn: DeviceFleetArnSchema,
    DeviceFleetSummaries: DeviceFleetSummariesSchema,
    DeviceFleetSummary: DeviceFleetSummarySchema,
    EntityName: EntityNameSchema,
    ListDeviceFleetsRequest: ListDeviceFleetsRequestSchema,
    ListDeviceFleetsResponse: ListDeviceFleetsResponseSchema,
    ListDeviceFleetsSortBy: ListDeviceFleetsSortBySchema,
    ListMaxResults: ListMaxResultsSchema,
    NameContains: NameContainsSchema,
    NextToken: NextTokenSchema,
    SortOrder: SortOrderSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=SageMaker.ListDeviceFleets', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetSagemakerListdevicefleetsModel.ListDeviceFleetsQuery,
    headers: XAmzTargetSagemakerListdevicefleetsModel.ListDeviceFleetsHeaders,
    body: 'ListDeviceFleetsRequest',
    response: { 200: 'ListDeviceFleetsResponse' },
    detail: {
      tags: [],
      description: 'Returns a list of devices in the fleet.',
      operationId: 'ListDeviceFleets',
    },
  })
