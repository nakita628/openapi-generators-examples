import { Elysia } from 'elysia'
import {
  ComputeSchema,
  ComputeArnSchema,
  ComputeNameSchema,
  ComputeNameOrArnSchema,
  ComputeStatusSchema,
  DescribeComputeInputSchema,
  DescribeComputeOutputSchema,
  DnsNameSchema,
  EC2InstanceTypeSchema,
  FleetArnSchema,
  FleetIdSchema,
  FleetIdOrArnSchema,
  GameLiftServiceSdkEndpointOutputSchema,
  InternalServiceExceptionSchema,
  InvalidRequestExceptionSchema,
  IpAddressSchema,
  LocationStringModelSchema,
  NotFoundExceptionSchema,
  OperatingSystemSchema,
  TimestampSchema,
  UnauthorizedExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetGameliftDescribecomputeModel } from './model'

export const xAmzTargetGameliftDescribecompute = new Elysia()
  .model({
    Compute: ComputeSchema,
    ComputeArn: ComputeArnSchema,
    ComputeName: ComputeNameSchema,
    ComputeNameOrArn: ComputeNameOrArnSchema,
    ComputeStatus: ComputeStatusSchema,
    DescribeComputeInput: DescribeComputeInputSchema,
    DescribeComputeOutput: DescribeComputeOutputSchema,
    DnsName: DnsNameSchema,
    EC2InstanceType: EC2InstanceTypeSchema,
    FleetArn: FleetArnSchema,
    FleetId: FleetIdSchema,
    FleetIdOrArn: FleetIdOrArnSchema,
    GameLiftServiceSdkEndpointOutput: GameLiftServiceSdkEndpointOutputSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    IpAddress: IpAddressSchema,
    LocationStringModel: LocationStringModelSchema,
    NotFoundException: NotFoundExceptionSchema,
    OperatingSystem: OperatingSystemSchema,
    Timestamp: TimestampSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
  })
  .post('/#X-Amz-Target=GameLift.DescribeCompute', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetGameliftDescribecomputeModel.DescribeComputeHeaders,
    body: 'DescribeComputeInput',
    response: {
      200: 'DescribeComputeOutput',
      480: 'UnauthorizedException',
      481: 'InvalidRequestException',
      482: 'NotFoundException',
      483: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        'Retrieves properties for a compute resource. To request a compute resource specify the fleet ID and compute name. If successful, Amazon GameLift returns an object containing the build properties.',
      operationId: 'DescribeCompute',
    },
  })
