import { Elysia } from 'elysia'
import {
  DescribeVpcPeeringAuthorizationsInputSchema,
  DescribeVpcPeeringAuthorizationsOutputSchema,
  InternalServiceExceptionSchema,
  InvalidRequestExceptionSchema,
  NonZeroAndMaxStringSchema,
  TimestampSchema,
  UnauthorizedExceptionSchema,
  VpcPeeringAuthorizationSchema,
  VpcPeeringAuthorizationListSchema,
} from '../../components/schemas'
import { XAmzTargetGameliftDescribevpcpeeringauthorizationsModel } from './model'

export const xAmzTargetGameliftDescribevpcpeeringauthorizations = new Elysia()
  .model({
    DescribeVpcPeeringAuthorizationsInput: DescribeVpcPeeringAuthorizationsInputSchema,
    DescribeVpcPeeringAuthorizationsOutput: DescribeVpcPeeringAuthorizationsOutputSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    NonZeroAndMaxString: NonZeroAndMaxStringSchema,
    Timestamp: TimestampSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
    VpcPeeringAuthorization: VpcPeeringAuthorizationSchema,
    VpcPeeringAuthorizationList: VpcPeeringAuthorizationListSchema,
  })
  .post('/#X-Amz-Target=GameLift.DescribeVpcPeeringAuthorizations', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetGameliftDescribevpcpeeringauthorizationsModel.DescribeVpcPeeringAuthorizationsHeaders,
    body: 'DescribeVpcPeeringAuthorizationsInput',
    response: {
      200: 'DescribeVpcPeeringAuthorizationsOutput',
      480: 'UnauthorizedException',
      481: 'InvalidRequestException',
      482: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        '<p>Retrieves valid VPC peering authorizations that are pending for the Amazon Web Services account. This operation returns all VPC peering authorizations and requests for peering. This includes those initiated and received by this account. </p> <p> <b>Related actions</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets">All APIs by task</a> </p>',
      operationId: 'DescribeVpcPeeringAuthorizations',
    },
  })
