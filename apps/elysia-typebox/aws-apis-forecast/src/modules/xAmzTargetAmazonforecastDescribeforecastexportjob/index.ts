import { Elysia } from 'elysia'
import {
  ArnSchema,
  DataDestinationSchema,
  DescribeForecastExportJobRequestSchema,
  DescribeForecastExportJobResponseSchema,
  FormatSchema,
  InvalidInputExceptionSchema,
  KMSKeyArnSchema,
  MessageSchema,
  NameSchema,
  ResourceNotFoundExceptionSchema,
  S3ConfigSchema,
  S3PathSchema,
  StatusSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonforecastDescribeforecastexportjobModel } from './model'

export const xAmzTargetAmazonforecastDescribeforecastexportjob = new Elysia()
  .model({
    Arn: ArnSchema,
    DataDestination: DataDestinationSchema,
    DescribeForecastExportJobRequest: DescribeForecastExportJobRequestSchema,
    DescribeForecastExportJobResponse: DescribeForecastExportJobResponseSchema,
    Format: FormatSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    KMSKeyArn: KMSKeyArnSchema,
    Message: MessageSchema,
    Name: NameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    S3Config: S3ConfigSchema,
    S3Path: S3PathSchema,
    Status: StatusSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=AmazonForecast.DescribeForecastExportJob', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAmazonforecastDescribeforecastexportjobModel.DescribeForecastExportJobHeaders,
    body: 'DescribeForecastExportJobRequest',
    response: {
      200: 'DescribeForecastExportJobResponse',
      480: 'InvalidInputException',
      481: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Describes a forecast export job created using the <a>CreateForecastExportJob</a> operation.</p> <p>In addition to listing the properties provided by the user in the <code>CreateForecastExportJob</code> request, this operation lists the following properties:</p> <ul> <li> <p> <code>CreationTime</code> </p> </li> <li> <p> <code>LastModificationTime</code> </p> </li> <li> <p> <code>Status</code> </p> </li> <li> <p> <code>Message</code> - If an error occurred, information about the error.</p> </li> </ul>',
      operationId: 'DescribeForecastExportJob',
    },
  })
