import { Elysia } from 'elysia'
import {
  ConfigurationSchema,
  CreationDateSchema,
  DescribeEventConfigurationsResponseSchema,
  EnabledSchema,
  EventConfigurationsSchema,
  InternalFailureExceptionSchema,
  InvalidRequestExceptionSchema,
  LastModifiedDateSchema,
  ThrottlingExceptionSchema,
  UpdateEventConfigurationsResponseSchema,
} from '../../components/schemas'
import { EventConfigurationsModel } from './model'

export const eventConfigurations = new Elysia()
  .model({
    Configuration: ConfigurationSchema,
    CreationDate: CreationDateSchema,
    DescribeEventConfigurationsResponse: DescribeEventConfigurationsResponseSchema,
    Enabled: EnabledSchema,
    EventConfigurations: EventConfigurationsSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    LastModifiedDate: LastModifiedDateSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UpdateEventConfigurationsResponse: UpdateEventConfigurationsResponseSchema,
  })
  .get('/event-configurations', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: EventConfigurationsModel.DescribeEventConfigurationsHeaders,
    response: {
      200: 'DescribeEventConfigurationsResponse',
      480: 'InternalFailureException',
      481: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        '<p>Describes event configurations.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DescribeEventConfigurations</a> action.</p>',
      operationId: 'DescribeEventConfigurations',
    },
  })
  .patch('/event-configurations', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: EventConfigurationsModel.UpdateEventConfigurationsHeaders,
    body: EventConfigurationsModel.UpdateEventConfigurationsBody,
    response: {
      200: 'UpdateEventConfigurationsResponse',
      480: 'InvalidRequestException',
      481: 'InternalFailureException',
      482: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        '<p>Updates the event configurations.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">UpdateEventConfigurations</a> action.</p>',
      operationId: 'UpdateEventConfigurations',
    },
  })
