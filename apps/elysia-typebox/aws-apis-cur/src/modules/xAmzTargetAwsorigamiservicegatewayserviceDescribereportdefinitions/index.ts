import { Elysia } from 'elysia'
import {
  AWSRegionSchema,
  AdditionalArtifactSchema,
  AdditionalArtifactListSchema,
  BillingViewArnSchema,
  CompressionFormatSchema,
  DescribeReportDefinitionsRequestSchema,
  DescribeReportDefinitionsResponseSchema,
  GenericStringSchema,
  InternalErrorExceptionSchema,
  MaxResultsSchema,
  RefreshClosedReportsSchema,
  ReportDefinitionSchema,
  ReportDefinitionListSchema,
  ReportFormatSchema,
  ReportNameSchema,
  ReportVersioningSchema,
  S3BucketSchema,
  S3PrefixSchema,
  SchemaElementSchema,
  SchemaElementListSchema,
  TimeUnitSchema,
} from '../../components/schemas'
import { XAmzTargetAwsorigamiservicegatewayserviceDescribereportdefinitionsModel } from './model'

export const xAmzTargetAwsorigamiservicegatewayserviceDescribereportdefinitions = new Elysia()
  .model({
    AWSRegion: AWSRegionSchema,
    AdditionalArtifact: AdditionalArtifactSchema,
    AdditionalArtifactList: AdditionalArtifactListSchema,
    BillingViewArn: BillingViewArnSchema,
    CompressionFormat: CompressionFormatSchema,
    DescribeReportDefinitionsRequest: DescribeReportDefinitionsRequestSchema,
    DescribeReportDefinitionsResponse: DescribeReportDefinitionsResponseSchema,
    GenericString: GenericStringSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    MaxResults: MaxResultsSchema,
    RefreshClosedReports: RefreshClosedReportsSchema,
    ReportDefinition: ReportDefinitionSchema,
    ReportDefinitionList: ReportDefinitionListSchema,
    ReportFormat: ReportFormatSchema,
    ReportName: ReportNameSchema,
    ReportVersioning: ReportVersioningSchema,
    S3Bucket: S3BucketSchema,
    S3Prefix: S3PrefixSchema,
    SchemaElement: SchemaElementSchema,
    SchemaElementList: SchemaElementListSchema,
    TimeUnit: TimeUnitSchema,
  })
  .post(
    '/#X-Amz-Target=AWSOrigamiServiceGatewayService.DescribeReportDefinitions',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAwsorigamiservicegatewayserviceDescribereportdefinitionsModel.DescribeReportDefinitionsQuery,
      headers:
        XAmzTargetAwsorigamiservicegatewayserviceDescribereportdefinitionsModel.DescribeReportDefinitionsHeaders,
      body: 'DescribeReportDefinitionsRequest',
      response: { 200: 'DescribeReportDefinitionsResponse', 480: 'InternalErrorException' },
      detail: {
        tags: [],
        description: 'Lists the AWS Cost and Usage reports available to this account.',
        operationId: 'DescribeReportDefinitions',
      },
    },
  )
