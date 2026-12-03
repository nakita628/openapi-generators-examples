import { Elysia } from 'elysia'
import {
  DestinationStatusSchema,
  InternalServerErrorSchema,
  KinesisStreamingDestinationInputSchema,
  KinesisStreamingDestinationOutputSchema,
  LimitExceededExceptionSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  StreamArnSchema,
  TableNameSchema,
} from '../../components/schemas'
import { XAmzTargetDynamodb20120810EnablekinesisstreamingdestinationModel } from './model'

export const xAmzTargetDynamodb20120810Enablekinesisstreamingdestination = new Elysia()
  .model({
    DestinationStatus: DestinationStatusSchema,
    InternalServerError: InternalServerErrorSchema,
    KinesisStreamingDestinationInput: KinesisStreamingDestinationInputSchema,
    KinesisStreamingDestinationOutput: KinesisStreamingDestinationOutputSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    StreamArn: StreamArnSchema,
    TableName: TableNameSchema,
  })
  .post(
    '/#X-Amz-Target=DynamoDB_20120810.EnableKinesisStreamingDestination',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetDynamodb20120810EnablekinesisstreamingdestinationModel.EnableKinesisStreamingDestinationHeaders,
      body: 'KinesisStreamingDestinationInput',
      response: {
        200: 'KinesisStreamingDestinationOutput',
        480: 'InternalServerError',
        481: 'LimitExceededException',
        482: 'ResourceInUseException',
        483: 'ResourceNotFoundException',
      },
      detail: {
        tags: [],
        description:
          "Starts table data replication to the specified Kinesis data stream at a timestamp chosen during the enable workflow. If this operation doesn't return results immediately, use DescribeKinesisStreamingDestination to check if streaming to the Kinesis data stream is ACTIVE.",
        operationId: 'EnableKinesisStreamingDestination',
      },
    },
  )
