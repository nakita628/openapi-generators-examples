import { Elysia } from 'elysia'
import {
  AdditionalMetricsListSchema,
  AdditionalMetricsMapSchema,
  DescribeDimensionKeysRequestSchema,
  DescribeDimensionKeysResponseSchema,
  DimensionGroupSchema,
  DimensionKeyDescriptionSchema,
  DimensionKeyDescriptionListSchema,
  DimensionMapSchema,
  DoubleSchema,
  ISOTimestampSchema,
  IntegerSchema,
  InternalServiceErrorSchema,
  InvalidArgumentExceptionSchema,
  LimitSchema,
  MaxResultsSchema,
  MetricQueryFilterMapSchema,
  MetricValuesListSchema,
  NextTokenSchema,
  NotAuthorizedExceptionSchema,
  RequestStringSchema,
  RequestStringListSchema,
  ResponsePartitionKeySchema,
  ResponsePartitionKeyListSchema,
  ServiceTypeSchema,
} from '../../components/schemas'
import { XAmzTargetPerformanceinsightsv20180227DescribedimensionkeysModel } from './model'

export const xAmzTargetPerformanceinsightsv20180227Describedimensionkeys = new Elysia()
  .model({
    AdditionalMetricsList: AdditionalMetricsListSchema,
    AdditionalMetricsMap: AdditionalMetricsMapSchema,
    DescribeDimensionKeysRequest: DescribeDimensionKeysRequestSchema,
    DescribeDimensionKeysResponse: DescribeDimensionKeysResponseSchema,
    DimensionGroup: DimensionGroupSchema,
    DimensionKeyDescription: DimensionKeyDescriptionSchema,
    DimensionKeyDescriptionList: DimensionKeyDescriptionListSchema,
    DimensionMap: DimensionMapSchema,
    Double: DoubleSchema,
    ISOTimestamp: ISOTimestampSchema,
    Integer: IntegerSchema,
    InternalServiceError: InternalServiceErrorSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    Limit: LimitSchema,
    MaxResults: MaxResultsSchema,
    MetricQueryFilterMap: MetricQueryFilterMapSchema,
    MetricValuesList: MetricValuesListSchema,
    NextToken: NextTokenSchema,
    NotAuthorizedException: NotAuthorizedExceptionSchema,
    RequestString: RequestStringSchema,
    RequestStringList: RequestStringListSchema,
    ResponsePartitionKey: ResponsePartitionKeySchema,
    ResponsePartitionKeyList: ResponsePartitionKeyListSchema,
    ServiceType: ServiceTypeSchema,
  })
  .post(
    '/#X-Amz-Target=PerformanceInsightsv20180227.DescribeDimensionKeys',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetPerformanceinsightsv20180227DescribedimensionkeysModel.DescribeDimensionKeysQuery,
      headers:
        XAmzTargetPerformanceinsightsv20180227DescribedimensionkeysModel.DescribeDimensionKeysHeaders,
      body: 'DescribeDimensionKeysRequest',
      response: {
        200: 'DescribeDimensionKeysResponse',
        480: 'InvalidArgumentException',
        481: 'InternalServiceError',
        482: 'NotAuthorizedException',
      },
      detail: {
        tags: [],
        description:
          '<p>For a specific time period, retrieve the top <code>N</code> dimension keys for a metric. </p> <note> <p>Each response element returns a maximum of 500 bytes. For larger elements, such as SQL statements, only the first 500 bytes are returned.</p> </note>',
        operationId: 'DescribeDimensionKeys',
      },
    },
  )
