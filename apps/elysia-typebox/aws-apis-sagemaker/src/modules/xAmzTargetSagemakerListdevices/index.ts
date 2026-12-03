import { Elysia } from 'elysia'
import {
  DeviceArnSchema,
  DeviceDescriptionSchema,
  DeviceSummariesSchema,
  DeviceSummarySchema,
  EdgeModelSummariesSchema,
  EdgeModelSummarySchema,
  EdgeVersionSchema,
  EntityNameSchema,
  ListDevicesRequestSchema,
  ListDevicesResponseSchema,
  ListMaxResultsSchema,
  NextTokenSchema,
  ThingNameSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerListdevicesModel } from './model'

export const xAmzTargetSagemakerListdevices = new Elysia()
  .model({
    DeviceArn: DeviceArnSchema,
    DeviceDescription: DeviceDescriptionSchema,
    DeviceSummaries: DeviceSummariesSchema,
    DeviceSummary: DeviceSummarySchema,
    EdgeModelSummaries: EdgeModelSummariesSchema,
    EdgeModelSummary: EdgeModelSummarySchema,
    EdgeVersion: EdgeVersionSchema,
    EntityName: EntityNameSchema,
    ListDevicesRequest: ListDevicesRequestSchema,
    ListDevicesResponse: ListDevicesResponseSchema,
    ListMaxResults: ListMaxResultsSchema,
    NextToken: NextTokenSchema,
    ThingName: ThingNameSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=SageMaker.ListDevices', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetSagemakerListdevicesModel.ListDevicesQuery,
    headers: XAmzTargetSagemakerListdevicesModel.ListDevicesHeaders,
    body: 'ListDevicesRequest',
    response: { 200: 'ListDevicesResponse' },
    detail: { tags: [], description: 'A list of devices.', operationId: 'ListDevices' },
  })
