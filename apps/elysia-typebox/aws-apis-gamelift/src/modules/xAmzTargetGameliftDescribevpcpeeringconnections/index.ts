import { Elysia } from 'elysia'
import {
  DescribeVpcPeeringConnectionsInputSchema,
  DescribeVpcPeeringConnectionsOutputSchema,
  FleetArnSchema,
  FleetIdSchema,
  InternalServiceExceptionSchema,
  InvalidRequestExceptionSchema,
  NonZeroAndMaxStringSchema,
  NotFoundExceptionSchema,
  UnauthorizedExceptionSchema,
  VpcPeeringConnectionSchema,
  VpcPeeringConnectionListSchema,
  VpcPeeringConnectionStatusSchema,
} from '../../components/schemas'
import { XAmzTargetGameliftDescribevpcpeeringconnectionsModel } from './model'

export const xAmzTargetGameliftDescribevpcpeeringconnections = new Elysia()
  .model({
    DescribeVpcPeeringConnectionsInput: DescribeVpcPeeringConnectionsInputSchema,
    DescribeVpcPeeringConnectionsOutput: DescribeVpcPeeringConnectionsOutputSchema,
    FleetArn: FleetArnSchema,
    FleetId: FleetIdSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    NonZeroAndMaxString: NonZeroAndMaxStringSchema,
    NotFoundException: NotFoundExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
    VpcPeeringConnection: VpcPeeringConnectionSchema,
    VpcPeeringConnectionList: VpcPeeringConnectionListSchema,
    VpcPeeringConnectionStatus: VpcPeeringConnectionStatusSchema,
  })
  .post('/#X-Amz-Target=GameLift.DescribeVpcPeeringConnections', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetGameliftDescribevpcpeeringconnectionsModel.DescribeVpcPeeringConnectionsHeaders,
    body: 'DescribeVpcPeeringConnectionsInput',
    response: {
      200: 'DescribeVpcPeeringConnectionsOutput',
      480: 'UnauthorizedException',
      481: 'InvalidRequestException',
      482: 'NotFoundException',
      483: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        '<p>Retrieves information on VPC peering connections. Use this operation to get peering information for all fleets or for one specific fleet ID. </p> <p>To retrieve connection information, call this operation from the Amazon Web Services account that is used to manage the Amazon GameLift fleets. Specify a fleet ID or leave the parameter empty to retrieve all connection records. If successful, the retrieved information includes both active and pending connections. Active connections identify the IpV4 CIDR block that the VPC uses to connect. </p> <p> <b>Related actions</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets">All APIs by task</a> </p>',
      operationId: 'DescribeVpcPeeringConnections',
    },
  })
