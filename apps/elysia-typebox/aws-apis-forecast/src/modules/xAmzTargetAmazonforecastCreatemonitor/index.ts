import { Elysia } from 'elysia'
import {
  ArnSchema,
  CreateMonitorRequestSchema,
  CreateMonitorResponseSchema,
  InvalidInputExceptionSchema,
  LimitExceededExceptionSchema,
  NameSchema,
  ResourceAlreadyExistsExceptionSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagValueSchema,
  TagsSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonforecastCreatemonitorModel } from './model'

export const xAmzTargetAmazonforecastCreatemonitor = new Elysia()
  .model({
    Arn: ArnSchema,
    CreateMonitorRequest: CreateMonitorRequestSchema,
    CreateMonitorResponse: CreateMonitorResponseSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    Name: NameSchema,
    ResourceAlreadyExistsException: ResourceAlreadyExistsExceptionSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagValue: TagValueSchema,
    Tags: TagsSchema,
  })
  .post('/#X-Amz-Target=AmazonForecast.CreateMonitor', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonforecastCreatemonitorModel.CreateMonitorHeaders,
    body: 'CreateMonitorRequest',
    response: {
      200: 'CreateMonitorResponse',
      480: 'InvalidInputException',
      481: 'ResourceAlreadyExistsException',
      482: 'ResourceNotFoundException',
      483: 'ResourceInUseException',
      484: 'LimitExceededException',
    },
    detail: {
      tags: [],
      description:
        'Creates a predictor monitor resource for an existing auto predictor. Predictor monitoring allows you to see how your predictor\'s performance changes over time. For more information, see <a href="https://docs.aws.amazon.com/forecast/latest/dg/predictor-monitoring.html">Predictor Monitoring</a>. ',
      operationId: 'CreateMonitor',
    },
  })
