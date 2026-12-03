import { Elysia } from 'elysia'
import {
  ArnSchema,
  DeviceEventSchema,
  DeviceEventListSchema,
  DeviceEventTimeSchema,
  DeviceEventTypeSchema,
  DeviceEventValueSchema,
  ListDeviceEventsRequestSchema,
  ListDeviceEventsResponseSchema,
  MaxResultsSchema,
  NextTokenSchema,
  NotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAlexaforbusinessListdeviceeventsModel } from './model'

export const xAmzTargetAlexaforbusinessListdeviceevents = new Elysia()
  .model({
    Arn: ArnSchema,
    DeviceEvent: DeviceEventSchema,
    DeviceEventList: DeviceEventListSchema,
    DeviceEventTime: DeviceEventTimeSchema,
    DeviceEventType: DeviceEventTypeSchema,
    DeviceEventValue: DeviceEventValueSchema,
    ListDeviceEventsRequest: ListDeviceEventsRequestSchema,
    ListDeviceEventsResponse: ListDeviceEventsResponseSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    NotFoundException: NotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=AlexaForBusiness.ListDeviceEvents', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAlexaforbusinessListdeviceeventsModel.ListDeviceEventsQuery,
    headers: XAmzTargetAlexaforbusinessListdeviceeventsModel.ListDeviceEventsHeaders,
    body: 'ListDeviceEventsRequest',
    response: { 200: 'ListDeviceEventsResponse', 480: 'NotFoundException' },
    detail: {
      tags: [],
      description:
        'Lists the device event history, including device connection status, for up to 30 days.',
      operationId: 'ListDeviceEvents',
    },
  })
