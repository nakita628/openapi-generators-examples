import { Elysia } from 'elysia'
import {
  EventMessageSchema,
  EventNumberSchema,
  ExtractedValuesSchema,
  FilterPatternSchema,
  InvalidParameterExceptionSchema,
  MetricFilterMatchRecordSchema,
  MetricFilterMatchesSchema,
  ServiceUnavailableExceptionSchema,
  TestEventMessagesSchema,
  TestMetricFilterRequestSchema,
  TestMetricFilterResponseSchema,
  ValueSchema,
} from '../../components/schemas'
import { XAmzTargetLogs20140328TestmetricfilterModel } from './model'

export const xAmzTargetLogs20140328Testmetricfilter = new Elysia()
  .model({
    EventMessage: EventMessageSchema,
    EventNumber: EventNumberSchema,
    ExtractedValues: ExtractedValuesSchema,
    FilterPattern: FilterPatternSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    MetricFilterMatchRecord: MetricFilterMatchRecordSchema,
    MetricFilterMatches: MetricFilterMatchesSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    TestEventMessages: TestEventMessagesSchema,
    TestMetricFilterRequest: TestMetricFilterRequestSchema,
    TestMetricFilterResponse: TestMetricFilterResponseSchema,
    Value: ValueSchema,
  })
  .post('/#X-Amz-Target=Logs_20140328.TestMetricFilter', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetLogs20140328TestmetricfilterModel.TestMetricFilterHeaders,
    body: 'TestMetricFilterRequest',
    response: {
      200: 'TestMetricFilterResponse',
      480: 'InvalidParameterException',
      481: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description:
        'Tests the filter pattern of a metric filter against a sample of log event messages. You can use this operation to validate the correctness of a metric filter pattern.',
      operationId: 'TestMetricFilter',
    },
  })
