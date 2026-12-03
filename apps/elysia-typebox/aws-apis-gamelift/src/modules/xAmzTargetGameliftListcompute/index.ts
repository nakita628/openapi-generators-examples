import { Elysia } from 'elysia'
import {
  ComputeSchema,
  ComputeArnSchema,
  ComputeListSchema,
  ComputeNameSchema,
  ComputeStatusSchema,
  DnsNameSchema,
  EC2InstanceTypeSchema,
  FleetArnSchema,
  FleetIdSchema,
  FleetIdOrArnSchema,
  GameLiftServiceSdkEndpointOutputSchema,
  InternalServiceExceptionSchema,
  InvalidRequestExceptionSchema,
  IpAddressSchema,
  ListComputeInputSchema,
  ListComputeOutputSchema,
  LocationStringModelSchema,
  NonZeroAndMaxStringSchema,
  OperatingSystemSchema,
  PositiveIntegerSchema,
  TimestampSchema,
  UnauthorizedExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetGameliftListcomputeModel } from './model'

export const xAmzTargetGameliftListcompute = new Elysia()
  .model({
    Compute: ComputeSchema,
    ComputeArn: ComputeArnSchema,
    ComputeList: ComputeListSchema,
    ComputeName: ComputeNameSchema,
    ComputeStatus: ComputeStatusSchema,
    DnsName: DnsNameSchema,
    EC2InstanceType: EC2InstanceTypeSchema,
    FleetArn: FleetArnSchema,
    FleetId: FleetIdSchema,
    FleetIdOrArn: FleetIdOrArnSchema,
    GameLiftServiceSdkEndpointOutput: GameLiftServiceSdkEndpointOutputSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    IpAddress: IpAddressSchema,
    ListComputeInput: ListComputeInputSchema,
    ListComputeOutput: ListComputeOutputSchema,
    LocationStringModel: LocationStringModelSchema,
    NonZeroAndMaxString: NonZeroAndMaxStringSchema,
    OperatingSystem: OperatingSystemSchema,
    PositiveInteger: PositiveIntegerSchema,
    Timestamp: TimestampSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
  })
  .post('/#X-Amz-Target=GameLift.ListCompute', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetGameliftListcomputeModel.ListComputeQuery,
    headers: XAmzTargetGameliftListcomputeModel.ListComputeHeaders,
    body: 'ListComputeInput',
    response: {
      200: 'ListComputeOutput',
      480: 'UnauthorizedException',
      481: 'InvalidRequestException',
      482: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        'Retrieves all compute resources registered to a fleet in your Amazon Web Services account. You can filter the result set by location.',
      operationId: 'ListCompute',
    },
  })
