import { Elysia } from 'elysia'
import {
  ArnSchema,
  DataDestinationSchema,
  DescribeExplainabilityExportRequestSchema,
  DescribeExplainabilityExportResponseSchema,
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
import { XAmzTargetAmazonforecastDescribeexplainabilityexportModel } from './model'

export const xAmzTargetAmazonforecastDescribeexplainabilityexport = new Elysia()
  .model({
    Arn: ArnSchema,
    DataDestination: DataDestinationSchema,
    DescribeExplainabilityExportRequest: DescribeExplainabilityExportRequestSchema,
    DescribeExplainabilityExportResponse: DescribeExplainabilityExportResponseSchema,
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
  .post('/#X-Amz-Target=AmazonForecast.DescribeExplainabilityExport', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAmazonforecastDescribeexplainabilityexportModel.DescribeExplainabilityExportHeaders,
    body: 'DescribeExplainabilityExportRequest',
    response: {
      200: 'DescribeExplainabilityExportResponse',
      480: 'InvalidInputException',
      481: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        'Describes an Explainability export created using the <a>CreateExplainabilityExport</a> operation.',
      operationId: 'DescribeExplainabilityExport',
    },
  })
