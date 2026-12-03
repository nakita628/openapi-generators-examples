import { Elysia } from 'elysia'
import {
  ArnSchema,
  DataDestinationSchema,
  DescribeWhatIfForecastExportRequestSchema,
  DescribeWhatIfForecastExportResponseSchema,
  FormatSchema,
  InvalidInputExceptionSchema,
  KMSKeyArnSchema,
  LongSchema,
  LongArnSchema,
  LongArnListSchema,
  MessageSchema,
  NameSchema,
  ResourceNotFoundExceptionSchema,
  S3ConfigSchema,
  S3PathSchema,
  StatusSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonforecastDescribewhatifforecastexportModel } from './model'

export const xAmzTargetAmazonforecastDescribewhatifforecastexport = new Elysia()
  .model({
    Arn: ArnSchema,
    DataDestination: DataDestinationSchema,
    DescribeWhatIfForecastExportRequest: DescribeWhatIfForecastExportRequestSchema,
    DescribeWhatIfForecastExportResponse: DescribeWhatIfForecastExportResponseSchema,
    Format: FormatSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    KMSKeyArn: KMSKeyArnSchema,
    Long: LongSchema,
    LongArn: LongArnSchema,
    LongArnList: LongArnListSchema,
    Message: MessageSchema,
    Name: NameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    S3Config: S3ConfigSchema,
    S3Path: S3PathSchema,
    Status: StatusSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=AmazonForecast.DescribeWhatIfForecastExport', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAmazonforecastDescribewhatifforecastexportModel.DescribeWhatIfForecastExportHeaders,
    body: 'DescribeWhatIfForecastExportRequest',
    response: {
      200: 'DescribeWhatIfForecastExportResponse',
      480: 'InvalidInputException',
      481: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Describes the what-if forecast export created using the <a>CreateWhatIfForecastExport</a> operation.</p> <p>In addition to listing the properties provided in the <code>CreateWhatIfForecastExport</code> request, this operation lists the following properties:</p> <ul> <li> <p> <code>CreationTime</code> </p> </li> <li> <p> <code>LastModificationTime</code> </p> </li> <li> <p> <code>Message</code> - If an error occurred, information about the error.</p> </li> <li> <p> <code>Status</code> </p> </li> </ul>',
      operationId: 'DescribeWhatIfForecastExport',
    },
  })
