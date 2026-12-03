import { Elysia } from 'elysia'
import {
  ArnSchema,
  CreateWhatIfForecastExportRequestSchema,
  CreateWhatIfForecastExportResponseSchema,
  DataDestinationSchema,
  FormatSchema,
  InvalidInputExceptionSchema,
  KMSKeyArnSchema,
  LimitExceededExceptionSchema,
  LongArnSchema,
  NameSchema,
  ResourceAlreadyExistsExceptionSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  S3ConfigSchema,
  S3PathSchema,
  TagSchema,
  TagKeySchema,
  TagValueSchema,
  TagsSchema,
  WhatIfForecastArnListForExportSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonforecastCreatewhatifforecastexportModel } from './model'

export const xAmzTargetAmazonforecastCreatewhatifforecastexport = new Elysia()
  .model({
    Arn: ArnSchema,
    CreateWhatIfForecastExportRequest: CreateWhatIfForecastExportRequestSchema,
    CreateWhatIfForecastExportResponse: CreateWhatIfForecastExportResponseSchema,
    DataDestination: DataDestinationSchema,
    Format: FormatSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    KMSKeyArn: KMSKeyArnSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    LongArn: LongArnSchema,
    Name: NameSchema,
    ResourceAlreadyExistsException: ResourceAlreadyExistsExceptionSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    S3Config: S3ConfigSchema,
    S3Path: S3PathSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagValue: TagValueSchema,
    Tags: TagsSchema,
    WhatIfForecastArnListForExport: WhatIfForecastArnListForExportSchema,
  })
  .post('/#X-Amz-Target=AmazonForecast.CreateWhatIfForecastExport', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAmazonforecastCreatewhatifforecastexportModel.CreateWhatIfForecastExportHeaders,
    body: 'CreateWhatIfForecastExportRequest',
    response: {
      200: 'CreateWhatIfForecastExportResponse',
      480: 'InvalidInputException',
      481: 'ResourceAlreadyExistsException',
      482: 'ResourceNotFoundException',
      483: 'ResourceInUseException',
      484: 'LimitExceededException',
    },
    detail: {
      tags: [],
      description:
        '<p>Exports a forecast created by the <a>CreateWhatIfForecast</a> operation to your Amazon Simple Storage Service (Amazon S3) bucket. The forecast file name will match the following conventions:</p> <p> <code>≈&lt;ForecastExportJobName&gt;_&lt;ExportTimestamp&gt;_&lt;PartNumber&gt;</code> </p> <p>The &lt;ExportTimestamp&gt; component is in Java SimpleDateFormat (yyyy-MM-ddTHH-mm-ssZ).</p> <p>You must specify a <a>DataDestination</a> object that includes an Identity and Access Management (IAM) role that Amazon Forecast can assume to access the Amazon S3 bucket. For more information, see <a>aws-forecast-iam-roles</a>.</p> <p>For more information, see <a>howitworks-forecast</a>.</p> <p>To get a list of all your what-if forecast export jobs, use the <a>ListWhatIfForecastExports</a> operation.</p> <note> <p>The <code>Status</code> of the forecast export job must be <code>ACTIVE</code> before you can access the forecast in your Amazon S3 bucket. To get the status, use the <a>DescribeWhatIfForecastExport</a> operation.</p> </note>',
      operationId: 'CreateWhatIfForecastExport',
    },
  })
