import { Elysia } from 'elysia'
import {
  ArnSchema,
  AttributeTypeSchema,
  DataSourceSchema,
  DescribeWhatIfAnalysisRequestSchema,
  DescribeWhatIfAnalysisResponseSchema,
  ErrorMessageSchema,
  FormatSchema,
  InvalidInputExceptionSchema,
  KMSKeyArnSchema,
  LongSchema,
  NameSchema,
  ResourceNotFoundExceptionSchema,
  S3ConfigSchema,
  S3PathSchema,
  SchemaSchema,
  SchemaAttributeSchema,
  SchemaAttributesSchema,
  StringSchema,
  TimeSeriesIdentifiersSchema,
  TimeSeriesSelectorSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonforecastDescribewhatifanalysisModel } from './model'

export const xAmzTargetAmazonforecastDescribewhatifanalysis = new Elysia()
  .model({
    Arn: ArnSchema,
    AttributeType: AttributeTypeSchema,
    DataSource: DataSourceSchema,
    DescribeWhatIfAnalysisRequest: DescribeWhatIfAnalysisRequestSchema,
    DescribeWhatIfAnalysisResponse: DescribeWhatIfAnalysisResponseSchema,
    ErrorMessage: ErrorMessageSchema,
    Format: FormatSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    KMSKeyArn: KMSKeyArnSchema,
    Long: LongSchema,
    Name: NameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    S3Config: S3ConfigSchema,
    S3Path: S3PathSchema,
    Schema: SchemaSchema,
    SchemaAttribute: SchemaAttributeSchema,
    SchemaAttributes: SchemaAttributesSchema,
    String: StringSchema,
    TimeSeriesIdentifiers: TimeSeriesIdentifiersSchema,
    TimeSeriesSelector: TimeSeriesSelectorSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=AmazonForecast.DescribeWhatIfAnalysis', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonforecastDescribewhatifanalysisModel.DescribeWhatIfAnalysisHeaders,
    body: 'DescribeWhatIfAnalysisRequest',
    response: {
      200: 'DescribeWhatIfAnalysisResponse',
      480: 'InvalidInputException',
      481: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Describes the what-if analysis created using the <a>CreateWhatIfAnalysis</a> operation.</p> <p>In addition to listing the properties provided in the <code>CreateWhatIfAnalysis</code> request, this operation lists the following properties:</p> <ul> <li> <p> <code>CreationTime</code> </p> </li> <li> <p> <code>LastModificationTime</code> </p> </li> <li> <p> <code>Message</code> - If an error occurred, information about the error.</p> </li> <li> <p> <code>Status</code> </p> </li> </ul>',
      operationId: 'DescribeWhatIfAnalysis',
    },
  })
