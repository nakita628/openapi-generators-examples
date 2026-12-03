import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DisableEnhancedMonitoringInputSchema,
  EnhancedMonitoringOutputSchema,
  InvalidArgumentExceptionSchema,
  LimitExceededExceptionSchema,
  MetricsNameSchema,
  MetricsNameListSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  StreamARNSchema,
  StreamNameSchema,
} from '../../components/schemas'
import { XAmzTargetKinesis20131202DisableenhancedmonitoringModel } from './model'

export const xAmzTargetKinesis20131202Disableenhancedmonitoring = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    DisableEnhancedMonitoringInput: DisableEnhancedMonitoringInputSchema,
    EnhancedMonitoringOutput: EnhancedMonitoringOutputSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    MetricsName: MetricsNameSchema,
    MetricsNameList: MetricsNameListSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    StreamARN: StreamARNSchema,
    StreamName: StreamNameSchema,
  })
  .post('/#X-Amz-Target=Kinesis_20131202.DisableEnhancedMonitoring', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetKinesis20131202DisableenhancedmonitoringModel.DisableEnhancedMonitoringHeaders,
    body: 'DisableEnhancedMonitoringInput',
    response: {
      200: 'EnhancedMonitoringOutput',
      480: 'InvalidArgumentException',
      481: 'LimitExceededException',
      482: 'ResourceInUseException',
      483: 'ResourceNotFoundException',
      484: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description:
        '<p>Disables enhanced monitoring.</p> <note> <p>When invoking this API, it is recommended you use the <code>StreamARN</code> input parameter rather than the <code>StreamName</code> input parameter.</p> </note>',
      operationId: 'DisableEnhancedMonitoring',
    },
  })
