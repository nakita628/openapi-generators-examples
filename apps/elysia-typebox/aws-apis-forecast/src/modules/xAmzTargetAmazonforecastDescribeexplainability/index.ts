import { Elysia } from 'elysia'
import {
  ArnSchema,
  AttributeTypeSchema,
  BooleanSchema,
  DataSourceSchema,
  DescribeExplainabilityRequestSchema,
  DescribeExplainabilityResponseSchema,
  ExplainabilityConfigSchema,
  InvalidInputExceptionSchema,
  KMSKeyArnSchema,
  LocalDateTimeSchema,
  LongSchema,
  MessageSchema,
  NameSchema,
  ResourceNotFoundExceptionSchema,
  S3ConfigSchema,
  S3PathSchema,
  SchemaSchema,
  SchemaAttributeSchema,
  SchemaAttributesSchema,
  StatusSchema,
  TimePointGranularitySchema,
  TimeSeriesGranularitySchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonforecastDescribeexplainabilityModel } from './model'

export const xAmzTargetAmazonforecastDescribeexplainability = new Elysia()
  .model({
    Arn: ArnSchema,
    AttributeType: AttributeTypeSchema,
    Boolean: BooleanSchema,
    DataSource: DataSourceSchema,
    DescribeExplainabilityRequest: DescribeExplainabilityRequestSchema,
    DescribeExplainabilityResponse: DescribeExplainabilityResponseSchema,
    ExplainabilityConfig: ExplainabilityConfigSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    KMSKeyArn: KMSKeyArnSchema,
    LocalDateTime: LocalDateTimeSchema,
    Long: LongSchema,
    Message: MessageSchema,
    Name: NameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    S3Config: S3ConfigSchema,
    S3Path: S3PathSchema,
    Schema: SchemaSchema,
    SchemaAttribute: SchemaAttributeSchema,
    SchemaAttributes: SchemaAttributesSchema,
    Status: StatusSchema,
    TimePointGranularity: TimePointGranularitySchema,
    TimeSeriesGranularity: TimeSeriesGranularitySchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=AmazonForecast.DescribeExplainability', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonforecastDescribeexplainabilityModel.DescribeExplainabilityHeaders,
    body: 'DescribeExplainabilityRequest',
    response: {
      200: 'DescribeExplainabilityResponse',
      480: 'InvalidInputException',
      481: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        'Describes an Explainability resource created using the <a>CreateExplainability</a> operation.',
      operationId: 'DescribeExplainability',
    },
  })
