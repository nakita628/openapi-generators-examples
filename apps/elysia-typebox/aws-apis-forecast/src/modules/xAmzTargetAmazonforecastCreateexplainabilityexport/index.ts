import { Elysia } from 'elysia'
import {
  ArnSchema,
  CreateExplainabilityExportRequestSchema,
  CreateExplainabilityExportResponseSchema,
  DataDestinationSchema,
  FormatSchema,
  InvalidInputExceptionSchema,
  KMSKeyArnSchema,
  LimitExceededExceptionSchema,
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
} from '../../components/schemas'
import { XAmzTargetAmazonforecastCreateexplainabilityexportModel } from './model'

export const xAmzTargetAmazonforecastCreateexplainabilityexport = new Elysia()
  .model({
    Arn: ArnSchema,
    CreateExplainabilityExportRequest: CreateExplainabilityExportRequestSchema,
    CreateExplainabilityExportResponse: CreateExplainabilityExportResponseSchema,
    DataDestination: DataDestinationSchema,
    Format: FormatSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    KMSKeyArn: KMSKeyArnSchema,
    LimitExceededException: LimitExceededExceptionSchema,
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
  })
  .post('/#X-Amz-Target=AmazonForecast.CreateExplainabilityExport', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAmazonforecastCreateexplainabilityexportModel.CreateExplainabilityExportHeaders,
    body: 'CreateExplainabilityExportRequest',
    response: {
      200: 'CreateExplainabilityExportResponse',
      480: 'InvalidInputException',
      481: 'ResourceAlreadyExistsException',
      482: 'ResourceNotFoundException',
      483: 'ResourceInUseException',
      484: 'LimitExceededException',
    },
    detail: {
      tags: [],
      description:
        '<p>Exports an Explainability resource created by the <a>CreateExplainability</a> operation. Exported files are exported to an Amazon Simple Storage Service (Amazon S3) bucket.</p> <p>You must specify a <a>DataDestination</a> object that includes an Amazon S3 bucket and an Identity and Access Management (IAM) role that Amazon Forecast can assume to access the Amazon S3 bucket. For more information, see <a>aws-forecast-iam-roles</a>.</p> <note> <p>The <code>Status</code> of the export job must be <code>ACTIVE</code> before you can access the export in your Amazon S3 bucket. To get the status, use the <a>DescribeExplainabilityExport</a> operation.</p> </note>',
      operationId: 'CreateExplainabilityExport',
    },
  })
