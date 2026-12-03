import { Elysia } from 'elysia'
import {
  AWSRegionSchema,
  AdditionalArtifactSchema,
  AdditionalArtifactListSchema,
  BillingViewArnSchema,
  CompressionFormatSchema,
  DuplicateReportNameExceptionSchema,
  InternalErrorExceptionSchema,
  PutReportDefinitionRequestSchema,
  PutReportDefinitionResponseSchema,
  RefreshClosedReportsSchema,
  ReportDefinitionSchema,
  ReportFormatSchema,
  ReportLimitReachedExceptionSchema,
  ReportNameSchema,
  ReportVersioningSchema,
  S3BucketSchema,
  S3PrefixSchema,
  SchemaElementSchema,
  SchemaElementListSchema,
  TimeUnitSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsorigamiservicegatewayservicePutreportdefinitionModel } from './model'

export const xAmzTargetAwsorigamiservicegatewayservicePutreportdefinition = new Elysia()
  .model({
    AWSRegion: AWSRegionSchema,
    AdditionalArtifact: AdditionalArtifactSchema,
    AdditionalArtifactList: AdditionalArtifactListSchema,
    BillingViewArn: BillingViewArnSchema,
    CompressionFormat: CompressionFormatSchema,
    DuplicateReportNameException: DuplicateReportNameExceptionSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    PutReportDefinitionRequest: PutReportDefinitionRequestSchema,
    PutReportDefinitionResponse: PutReportDefinitionResponseSchema,
    RefreshClosedReports: RefreshClosedReportsSchema,
    ReportDefinition: ReportDefinitionSchema,
    ReportFormat: ReportFormatSchema,
    ReportLimitReachedException: ReportLimitReachedExceptionSchema,
    ReportName: ReportNameSchema,
    ReportVersioning: ReportVersioningSchema,
    S3Bucket: S3BucketSchema,
    S3Prefix: S3PrefixSchema,
    SchemaElement: SchemaElementSchema,
    SchemaElementList: SchemaElementListSchema,
    TimeUnit: TimeUnitSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSOrigamiServiceGatewayService.PutReportDefinition',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwsorigamiservicegatewayservicePutreportdefinitionModel.PutReportDefinitionHeaders,
      body: 'PutReportDefinitionRequest',
      response: {
        200: 'PutReportDefinitionResponse',
        480: 'DuplicateReportNameException',
        481: 'ReportLimitReachedException',
        482: 'InternalErrorException',
        483: 'ValidationException',
      },
      detail: {
        tags: [],
        description: 'Creates a new report using the description that you provide.',
        operationId: 'PutReportDefinition',
      },
    },
  )
