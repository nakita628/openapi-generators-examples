import { Elysia } from 'elysia'
import {
  AttributesSchema,
  DescribeDeviceResponseSchema,
  DeviceSchema,
  DeviceAttributesSchema,
  DeviceDescriptionSchema,
  DeviceEventSchema,
  DeviceMethodSchema,
  FinalizeDeviceClaimResponseSchema,
  GetDeviceMethodsResponseSchema,
  InitiateDeviceClaimResponseSchema,
  InternalFailureExceptionSchema,
  InvalidRequestExceptionSchema,
  InvokeDeviceMethodResponseSchema,
  ListDeviceEventsResponseSchema,
  ListDevicesResponseSchema,
  PreconditionFailedExceptionSchema,
  RangeNotSatisfiableExceptionSchema,
  ResourceConflictExceptionSchema,
  ResourceNotFoundExceptionSchema,
  UnclaimDeviceResponseSchema,
  UpdateDeviceStateResponseSchema,
  BooleanSchema,
  DoubleMin0Max100Schema,
  ListOfDeviceDescriptionSchema,
  ListOfDeviceEventSchema,
  ListOfDeviceMethodSchema,
  MapOfStringSchema,
  StringSchema,
} from '../../components/schemas'
import { DevicesModel } from './model'

export const devices = new Elysia()
  .model({
    Attributes: AttributesSchema,
    DescribeDeviceResponse: DescribeDeviceResponseSchema,
    Device: DeviceSchema,
    DeviceAttributes: DeviceAttributesSchema,
    DeviceDescription: DeviceDescriptionSchema,
    DeviceEvent: DeviceEventSchema,
    DeviceMethod: DeviceMethodSchema,
    FinalizeDeviceClaimResponse: FinalizeDeviceClaimResponseSchema,
    GetDeviceMethodsResponse: GetDeviceMethodsResponseSchema,
    InitiateDeviceClaimResponse: InitiateDeviceClaimResponseSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    InvokeDeviceMethodResponse: InvokeDeviceMethodResponseSchema,
    ListDeviceEventsResponse: ListDeviceEventsResponseSchema,
    ListDevicesResponse: ListDevicesResponseSchema,
    PreconditionFailedException: PreconditionFailedExceptionSchema,
    RangeNotSatisfiableException: RangeNotSatisfiableExceptionSchema,
    ResourceConflictException: ResourceConflictExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    UnclaimDeviceResponse: UnclaimDeviceResponseSchema,
    UpdateDeviceStateResponse: UpdateDeviceStateResponseSchema,
    Boolean: BooleanSchema,
    DoubleMin0Max100: DoubleMin0Max100Schema,
    ListOfDeviceDescription: ListOfDeviceDescriptionSchema,
    ListOfDeviceEvent: ListOfDeviceEventSchema,
    ListOfDeviceMethod: ListOfDeviceMethodSchema,
    MapOfString: MapOfStringSchema,
    String: StringSchema,
  })
  .get('/devices/:deviceId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.DescribeDeviceParams,
    headers: DevicesModel.DescribeDeviceHeaders,
    response: {
      200: 'DescribeDeviceResponse',
      480: 'ResourceNotFoundException',
      481: 'InvalidRequestException',
      482: 'InternalFailureException',
    },
    detail: {
      tags: [],
      description:
        'Given a device ID, returns a DescribeDeviceResponse object describing the\n details of the device.',
      operationId: 'DescribeDevice',
    },
  })
  .put('/devices/:deviceId/finalize-claim', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.FinalizeDeviceClaimParams,
    headers: DevicesModel.FinalizeDeviceClaimHeaders,
    body: DevicesModel.FinalizeDeviceClaimBody,
    response: {
      200: 'FinalizeDeviceClaimResponse',
      480: 'ResourceNotFoundException',
      481: 'InvalidRequestException',
      482: 'InternalFailureException',
      483: 'PreconditionFailedException',
      484: 'ResourceConflictException',
    },
    detail: {
      tags: [],
      description:
        '<p>Given a device ID, finalizes the claim request for the associated device.</p><note>\n <p>Claiming a device consists of initiating a claim, then publishing a device event,\n and finalizing the claim. For a device of type button, a device event can\n be published by simply clicking the device.</p>\n </note>',
      operationId: 'FinalizeDeviceClaim',
    },
  })
  .get('/devices/:deviceId/methods', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.GetDeviceMethodsParams,
    headers: DevicesModel.GetDeviceMethodsHeaders,
    response: {
      200: 'GetDeviceMethodsResponse',
      480: 'ResourceNotFoundException',
      481: 'InvalidRequestException',
      482: 'InternalFailureException',
    },
    detail: {
      tags: [],
      description: 'Given a device ID, returns the invokable methods associated with the device.',
      operationId: 'GetDeviceMethods',
    },
  })
  .post('/devices/:deviceId/methods', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.InvokeDeviceMethodParams,
    headers: DevicesModel.InvokeDeviceMethodHeaders,
    body: DevicesModel.InvokeDeviceMethodBody,
    response: {
      200: 'InvokeDeviceMethodResponse',
      480: 'InvalidRequestException',
      481: 'PreconditionFailedException',
      482: 'InternalFailureException',
      483: 'ResourceNotFoundException',
      484: 'RangeNotSatisfiableException',
      485: 'ResourceConflictException',
    },
    detail: {
      tags: [],
      description:
        'Given a device ID, issues a request to invoke a named device method (with possible\n parameters). See the "Example POST" code snippet below.',
      operationId: 'InvokeDeviceMethod',
    },
  })
  .put('/devices/:deviceId/initiate-claim', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.InitiateDeviceClaimParams,
    headers: DevicesModel.InitiateDeviceClaimHeaders,
    response: {
      200: 'InitiateDeviceClaimResponse',
      480: 'ResourceNotFoundException',
      481: 'InvalidRequestException',
      482: 'InternalFailureException',
      483: 'ResourceConflictException',
    },
    detail: {
      tags: [],
      description:
        '<p>Given a device ID, initiates a claim request for the associated device.</p><note>\n <p>Claiming a device consists of initiating a claim, then publishing a device event,\n and finalizing the claim. For a device of type button, a device event can\n be published by simply clicking the device.</p>\n </note>',
      operationId: 'InitiateDeviceClaim',
    },
  })
  .get('/devices/:deviceId/events#fromTimeStamp&toTimeStamp', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.ListDeviceEventsParams,
    query: DevicesModel.ListDeviceEventsQuery,
    headers: DevicesModel.ListDeviceEventsHeaders,
    response: {
      200: 'ListDeviceEventsResponse',
      480: 'ResourceNotFoundException',
      481: 'RangeNotSatisfiableException',
      482: 'InvalidRequestException',
      483: 'InternalFailureException',
    },
    detail: {
      tags: [],
      description:
        'Using a device ID, returns a DeviceEventsResponse object containing an\n array of events for the device.',
      operationId: 'ListDeviceEvents',
    },
  })
  .get('/devices', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: DevicesModel.ListDevicesQuery,
    headers: DevicesModel.ListDevicesHeaders,
    response: {
      200: 'ListDevicesResponse',
      480: 'RangeNotSatisfiableException',
      481: 'InvalidRequestException',
      482: 'InternalFailureException',
    },
    detail: {
      tags: [],
      description: 'Lists the 1-Click compatible devices associated with your AWS account.',
      operationId: 'ListDevices',
    },
  })
  .put('/devices/:deviceId/unclaim', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.UnclaimDeviceParams,
    headers: DevicesModel.UnclaimDeviceHeaders,
    response: {
      200: 'UnclaimDeviceResponse',
      480: 'ResourceNotFoundException',
      481: 'InvalidRequestException',
      482: 'InternalFailureException',
    },
    detail: {
      tags: [],
      description: 'Disassociates a device from your AWS account using its device ID.',
      operationId: 'UnclaimDevice',
    },
  })
  .put('/devices/:deviceId/state', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.UpdateDeviceStateParams,
    headers: DevicesModel.UpdateDeviceStateHeaders,
    body: DevicesModel.UpdateDeviceStateBody,
    response: {
      200: 'UpdateDeviceStateResponse',
      480: 'ResourceNotFoundException',
      481: 'InvalidRequestException',
      482: 'InternalFailureException',
    },
    detail: {
      tags: [],
      description:
        'Using a Boolean value (true or false), this operation\n enables or disables the device given a device ID.',
      operationId: 'UpdateDeviceState',
    },
  })
