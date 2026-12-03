import { Elysia } from 'elysia'
import {
  ArnSchema,
  AttributeTypeSchema,
  DataSourceSchema,
  DescribeForecastRequestSchema,
  DescribeForecastResponseSchema,
  ErrorMessageSchema,
  ForecastTypeSchema,
  ForecastTypesSchema,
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
import { XAmzTargetAmazonforecastDescribeforecastModel } from './model'

export const xAmzTargetAmazonforecastDescribeforecast = new Elysia()
  .model({
    Arn: ArnSchema,
    AttributeType: AttributeTypeSchema,
    DataSource: DataSourceSchema,
    DescribeForecastRequest: DescribeForecastRequestSchema,
    DescribeForecastResponse: DescribeForecastResponseSchema,
    ErrorMessage: ErrorMessageSchema,
    ForecastType: ForecastTypeSchema,
    ForecastTypes: ForecastTypesSchema,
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
  .post('/#X-Amz-Target=AmazonForecast.DescribeForecast', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonforecastDescribeforecastModel.DescribeForecastHeaders,
    body: 'DescribeForecastRequest',
    response: {
      200: 'DescribeForecastResponse',
      480: 'InvalidInputException',
      481: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Describes a forecast created using the <a>CreateForecast</a> operation.</p> <p>In addition to listing the properties provided in the <code>CreateForecast</code> request, this operation lists the following properties:</p> <ul> <li> <p> <code>DatasetGroupArn</code> - The dataset group that provided the training data.</p> </li> <li> <p> <code>CreationTime</code> </p> </li> <li> <p> <code>LastModificationTime</code> </p> </li> <li> <p> <code>Status</code> </p> </li> <li> <p> <code>Message</code> - If an error occurred, information about the error.</p> </li> </ul>',
      operationId: 'DescribeForecast',
    },
  })
