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
import { XAmzTargetDynamodb20120810DisablekinesisstreamingdestinationModel } from './model'

export const xAmzTargetDynamodb20120810Disablekinesisstreamingdestination = new Elysia()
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
    '/#X-Amz-Target=DynamoDB_20120810.DisableKinesisStreamingDestination',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetDynamodb20120810DisablekinesisstreamingdestinationModel.DisableKinesisStreamingDestinationHeaders,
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
          'Stops replication from the DynamoDB table to the Kinesis data stream. This is done without deleting either of the resources.',
        operationId: 'DisableKinesisStreamingDestination',
      },
    },
  )
