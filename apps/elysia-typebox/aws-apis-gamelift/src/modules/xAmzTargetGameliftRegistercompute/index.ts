import { Elysia } from 'elysia'
import {
  ComputeSchema,
  ComputeArnSchema,
  ComputeNameSchema,
  ComputeStatusSchema,
  ConflictExceptionSchema,
  DnsNameSchema,
  DnsNameInputSchema,
  EC2InstanceTypeSchema,
  FleetArnSchema,
  FleetIdSchema,
  FleetIdOrArnSchema,
  GameLiftServiceSdkEndpointOutputSchema,
  InternalServiceExceptionSchema,
  InvalidRequestExceptionSchema,
  IpAddressSchema,
  LocationStringModelSchema,
  NonZeroAndMaxStringSchema,
  OperatingSystemSchema,
  RegisterComputeInputSchema,
  RegisterComputeOutputSchema,
  TimestampSchema,
  UnauthorizedExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetGameliftRegistercomputeModel } from './model'

export const xAmzTargetGameliftRegistercompute = new Elysia()
  .model({
    Compute: ComputeSchema,
    ComputeArn: ComputeArnSchema,
    ComputeName: ComputeNameSchema,
    ComputeStatus: ComputeStatusSchema,
    ConflictException: ConflictExceptionSchema,
    DnsName: DnsNameSchema,
    DnsNameInput: DnsNameInputSchema,
    EC2InstanceType: EC2InstanceTypeSchema,
    FleetArn: FleetArnSchema,
    FleetId: FleetIdSchema,
    FleetIdOrArn: FleetIdOrArnSchema,
    GameLiftServiceSdkEndpointOutput: GameLiftServiceSdkEndpointOutputSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    IpAddress: IpAddressSchema,
    LocationStringModel: LocationStringModelSchema,
    NonZeroAndMaxString: NonZeroAndMaxStringSchema,
    OperatingSystem: OperatingSystemSchema,
    RegisterComputeInput: RegisterComputeInputSchema,
    RegisterComputeOutput: RegisterComputeOutputSchema,
    Timestamp: TimestampSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
  })
  .post('/#X-Amz-Target=GameLift.RegisterCompute', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetGameliftRegistercomputeModel.RegisterComputeHeaders,
    body: 'RegisterComputeInput',
    response: {
      200: 'RegisterComputeOutput',
      480: 'UnauthorizedException',
      481: 'InvalidRequestException',
      482: 'ConflictException',
      483: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        '<p>Registers your compute resources in a fleet you previously created. After you register a compute to your fleet, you can monitor and manage your compute using Amazon GameLift. The operation returns the compute resource containing SDK endpoint you can use to connect your game server to Amazon GameLift.</p> <p> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/fleets-creating-anywhere.html">Create an Anywhere fleet</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/integration-testing.html">Test your integration</a> </p> </li> </ul>',
      operationId: 'RegisterCompute',
    },
  })
