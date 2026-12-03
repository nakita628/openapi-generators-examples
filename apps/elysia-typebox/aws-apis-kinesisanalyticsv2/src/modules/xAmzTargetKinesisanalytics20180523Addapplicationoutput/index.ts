import { Elysia } from 'elysia'
import {
  AddApplicationOutputRequestSchema,
  AddApplicationOutputResponseSchema,
  ApplicationNameSchema,
  ApplicationVersionIdSchema,
  ConcurrentModificationExceptionSchema,
  DestinationSchemaSchema,
  IdSchema,
  InAppStreamNameSchema,
  InvalidArgumentExceptionSchema,
  InvalidRequestExceptionSchema,
  KinesisFirehoseOutputSchema,
  KinesisFirehoseOutputDescriptionSchema,
  KinesisStreamsOutputSchema,
  KinesisStreamsOutputDescriptionSchema,
  LambdaOutputSchema,
  LambdaOutputDescriptionSchema,
  OutputSchema,
  OutputDescriptionSchema,
  OutputDescriptionsSchema,
  RecordFormatTypeSchema,
  ResourceARNSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  RoleARNSchema,
} from '../../components/schemas'
import { XAmzTargetKinesisanalytics20180523AddapplicationoutputModel } from './model'

export const xAmzTargetKinesisanalytics20180523Addapplicationoutput = new Elysia()
  .model({
    AddApplicationOutputRequest: AddApplicationOutputRequestSchema,
    AddApplicationOutputResponse: AddApplicationOutputResponseSchema,
    ApplicationName: ApplicationNameSchema,
    ApplicationVersionId: ApplicationVersionIdSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    DestinationSchema: DestinationSchemaSchema,
    Id: IdSchema,
    InAppStreamName: InAppStreamNameSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    KinesisFirehoseOutput: KinesisFirehoseOutputSchema,
    KinesisFirehoseOutputDescription: KinesisFirehoseOutputDescriptionSchema,
    KinesisStreamsOutput: KinesisStreamsOutputSchema,
    KinesisStreamsOutputDescription: KinesisStreamsOutputDescriptionSchema,
    LambdaOutput: LambdaOutputSchema,
    LambdaOutputDescription: LambdaOutputDescriptionSchema,
    Output: OutputSchema,
    OutputDescription: OutputDescriptionSchema,
    OutputDescriptions: OutputDescriptionsSchema,
    RecordFormatType: RecordFormatTypeSchema,
    ResourceARN: ResourceARNSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    RoleARN: RoleARNSchema,
  })
  .post(
    '/#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationOutput',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetKinesisanalytics20180523AddapplicationoutputModel.AddApplicationOutputHeaders,
      body: 'AddApplicationOutputRequest',
      response: {
        200: 'AddApplicationOutputResponse',
        480: 'ResourceNotFoundException',
        481: 'ResourceInUseException',
        482: 'InvalidArgumentException',
        483: 'ConcurrentModificationException',
        484: 'InvalidRequestException',
      },
      detail: {
        tags: [],
        description:
          '<p>Adds an external destination to your SQL-based Kinesis Data Analytics application.</p> <p>If you want Kinesis Data Analytics to deliver data from an in-application stream within your application to an external destination (such as an Kinesis data stream, a Kinesis Data Firehose delivery stream, or an Amazon Lambda function), you add the relevant configuration to your application using this operation. You can configure one or more outputs for your application. Each output configuration maps an in-application stream and an external destination.</p> <p> You can use one of the output configurations to deliver data from your in-application error stream to an external destination so that you can analyze the errors. </p> <p> Any configuration update, including adding a streaming source using this operation, results in a new version of the application. You can use the <a>DescribeApplication</a> operation to find the current application version.</p>',
        operationId: 'AddApplicationOutput',
      },
    },
  )
