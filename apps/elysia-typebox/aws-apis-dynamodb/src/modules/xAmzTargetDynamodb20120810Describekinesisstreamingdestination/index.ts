import { Elysia } from 'elysia'
import {
  DescribeKinesisStreamingDestinationInputSchema,
  DescribeKinesisStreamingDestinationOutputSchema,
  DestinationStatusSchema,
  InternalServerErrorSchema,
  KinesisDataStreamDestinationSchema,
  KinesisDataStreamDestinationsSchema,
  ResourceNotFoundExceptionSchema,
  StreamArnSchema,
  StringSchema,
  TableNameSchema,
} from '../../components/schemas'
import { XAmzTargetDynamodb20120810DescribekinesisstreamingdestinationModel } from './model'

export const xAmzTargetDynamodb20120810Describekinesisstreamingdestination = new Elysia()
  .model({
    DescribeKinesisStreamingDestinationInput: DescribeKinesisStreamingDestinationInputSchema,
    DescribeKinesisStreamingDestinationOutput: DescribeKinesisStreamingDestinationOutputSchema,
    DestinationStatus: DestinationStatusSchema,
    InternalServerError: InternalServerErrorSchema,
    KinesisDataStreamDestination: KinesisDataStreamDestinationSchema,
    KinesisDataStreamDestinations: KinesisDataStreamDestinationsSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    StreamArn: StreamArnSchema,
    String: StringSchema,
    TableName: TableNameSchema,
  })
  .post(
    '/#X-Amz-Target=DynamoDB_20120810.DescribeKinesisStreamingDestination',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetDynamodb20120810DescribekinesisstreamingdestinationModel.DescribeKinesisStreamingDestinationHeaders,
      body: 'DescribeKinesisStreamingDestinationInput',
      response: {
        200: 'DescribeKinesisStreamingDestinationOutput',
        480: 'ResourceNotFoundException',
        481: 'InternalServerError',
      },
      detail: {
        tags: [],
        description: 'Returns information about the status of Kinesis streaming.',
        operationId: 'DescribeKinesisStreamingDestination',
      },
    },
  )
