import { Elysia } from 'elysia'
import {
  AccessPolicySchema,
  ArnSchema,
  DescribeDestinationsRequestSchema,
  DescribeDestinationsResponseSchema,
  DescribeLimitSchema,
  DestinationSchema,
  DestinationNameSchema,
  DestinationsSchema,
  InvalidParameterExceptionSchema,
  NextTokenSchema,
  RoleArnSchema,
  ServiceUnavailableExceptionSchema,
  TargetArnSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetLogs20140328DescribedestinationsModel } from './model'

export const xAmzTargetLogs20140328Describedestinations = new Elysia()
  .model({
    AccessPolicy: AccessPolicySchema,
    Arn: ArnSchema,
    DescribeDestinationsRequest: DescribeDestinationsRequestSchema,
    DescribeDestinationsResponse: DescribeDestinationsResponseSchema,
    DescribeLimit: DescribeLimitSchema,
    Destination: DestinationSchema,
    DestinationName: DestinationNameSchema,
    Destinations: DestinationsSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    NextToken: NextTokenSchema,
    RoleArn: RoleArnSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    TargetArn: TargetArnSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=Logs_20140328.DescribeDestinations', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetLogs20140328DescribedestinationsModel.DescribeDestinationsQuery,
    headers: XAmzTargetLogs20140328DescribedestinationsModel.DescribeDestinationsHeaders,
    body: 'DescribeDestinationsRequest',
    response: {
      200: 'DescribeDestinationsResponse',
      480: 'InvalidParameterException',
      481: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description: 'Lists all your destinations. The results are ASCII-sorted by destination name.',
      operationId: 'DescribeDestinations',
    },
  })
