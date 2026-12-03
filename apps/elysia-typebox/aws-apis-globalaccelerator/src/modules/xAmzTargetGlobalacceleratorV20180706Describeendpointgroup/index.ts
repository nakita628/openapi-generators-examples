import { Elysia } from 'elysia'
import {
  DescribeEndpointGroupRequestSchema,
  DescribeEndpointGroupResponseSchema,
  EndpointDescriptionSchema,
  EndpointDescriptionsSchema,
  EndpointGroupSchema,
  EndpointGroupNotFoundExceptionSchema,
  EndpointWeightSchema,
  GenericBooleanSchema,
  GenericStringSchema,
  HealthCheckIntervalSecondsSchema,
  HealthCheckPathSchema,
  HealthCheckPortSchema,
  HealthCheckProtocolSchema,
  HealthStateSchema,
  InternalServiceErrorExceptionSchema,
  InvalidArgumentExceptionSchema,
  PortNumberSchema,
  PortOverrideSchema,
  PortOverridesSchema,
  ThresholdCountSchema,
  TrafficDialPercentageSchema,
} from '../../components/schemas'
import { XAmzTargetGlobalacceleratorV20180706DescribeendpointgroupModel } from './model'

export const xAmzTargetGlobalacceleratorV20180706Describeendpointgroup = new Elysia()
  .model({
    DescribeEndpointGroupRequest: DescribeEndpointGroupRequestSchema,
    DescribeEndpointGroupResponse: DescribeEndpointGroupResponseSchema,
    EndpointDescription: EndpointDescriptionSchema,
    EndpointDescriptions: EndpointDescriptionsSchema,
    EndpointGroup: EndpointGroupSchema,
    EndpointGroupNotFoundException: EndpointGroupNotFoundExceptionSchema,
    EndpointWeight: EndpointWeightSchema,
    GenericBoolean: GenericBooleanSchema,
    GenericString: GenericStringSchema,
    HealthCheckIntervalSeconds: HealthCheckIntervalSecondsSchema,
    HealthCheckPath: HealthCheckPathSchema,
    HealthCheckPort: HealthCheckPortSchema,
    HealthCheckProtocol: HealthCheckProtocolSchema,
    HealthState: HealthStateSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    PortNumber: PortNumberSchema,
    PortOverride: PortOverrideSchema,
    PortOverrides: PortOverridesSchema,
    ThresholdCount: ThresholdCountSchema,
    TrafficDialPercentage: TrafficDialPercentageSchema,
  })
  .post(
    '/#X-Amz-Target=GlobalAccelerator_V20180706.DescribeEndpointGroup',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetGlobalacceleratorV20180706DescribeendpointgroupModel.DescribeEndpointGroupHeaders,
      body: 'DescribeEndpointGroupRequest',
      response: {
        200: 'DescribeEndpointGroupResponse',
        480: 'InvalidArgumentException',
        481: 'EndpointGroupNotFoundException',
        482: 'InternalServiceErrorException',
      },
      detail: {
        tags: [],
        description: 'Describe an endpoint group. ',
        operationId: 'DescribeEndpointGroup',
      },
    },
  )
