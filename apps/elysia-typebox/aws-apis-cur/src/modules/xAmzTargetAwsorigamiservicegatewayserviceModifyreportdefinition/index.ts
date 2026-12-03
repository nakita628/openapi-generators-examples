import { Elysia } from 'elysia'
import {
  AWSRegionSchema,
  AdditionalArtifactSchema,
  AdditionalArtifactListSchema,
  BillingViewArnSchema,
  CompressionFormatSchema,
  InternalErrorExceptionSchema,
  ModifyReportDefinitionRequestSchema,
  ModifyReportDefinitionResponseSchema,
  RefreshClosedReportsSchema,
  ReportDefinitionSchema,
  ReportFormatSchema,
  ReportNameSchema,
  ReportVersioningSchema,
  S3BucketSchema,
  S3PrefixSchema,
  SchemaElementSchema,
  SchemaElementListSchema,
  TimeUnitSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsorigamiservicegatewayserviceModifyreportdefinitionModel } from './model'

export const xAmzTargetAwsorigamiservicegatewayserviceModifyreportdefinition = new Elysia()
  .model({
    AWSRegion: AWSRegionSchema,
    AdditionalArtifact: AdditionalArtifactSchema,
    AdditionalArtifactList: AdditionalArtifactListSchema,
    BillingViewArn: BillingViewArnSchema,
    CompressionFormat: CompressionFormatSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    ModifyReportDefinitionRequest: ModifyReportDefinitionRequestSchema,
    ModifyReportDefinitionResponse: ModifyReportDefinitionResponseSchema,
    RefreshClosedReports: RefreshClosedReportsSchema,
    ReportDefinition: ReportDefinitionSchema,
    ReportFormat: ReportFormatSchema,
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
    '/#X-Amz-Target=AWSOrigamiServiceGatewayService.ModifyReportDefinition',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwsorigamiservicegatewayserviceModifyreportdefinitionModel.ModifyReportDefinitionHeaders,
      body: 'ModifyReportDefinitionRequest',
      response: {
        200: 'ModifyReportDefinitionResponse',
        480: 'InternalErrorException',
        481: 'ValidationException',
      },
      detail: {
        tags: [],
        description: 'Allows you to programatically update your report preferences.',
        operationId: 'ModifyReportDefinition',
      },
    },
  )
