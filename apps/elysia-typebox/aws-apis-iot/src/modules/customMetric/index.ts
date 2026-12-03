import { Elysia } from 'elysia'
import {
  CreateCustomMetricResponseSchema,
  CustomMetricArnSchema,
  CustomMetricDisplayNameSchema,
  CustomMetricTypeSchema,
  DeleteCustomMetricResponseSchema,
  DescribeCustomMetricResponseSchema,
  InternalFailureExceptionSchema,
  InvalidRequestExceptionSchema,
  LimitExceededExceptionSchema,
  MetricNameSchema,
  ResourceAlreadyExistsExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagValueSchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
  UpdateCustomMetricResponseSchema,
} from '../../components/schemas'
import { CustomMetricModel } from './model'

export const customMetric = new Elysia()
  .model({
    CreateCustomMetricResponse: CreateCustomMetricResponseSchema,
    CustomMetricArn: CustomMetricArnSchema,
    CustomMetricDisplayName: CustomMetricDisplayNameSchema,
    CustomMetricType: CustomMetricTypeSchema,
    DeleteCustomMetricResponse: DeleteCustomMetricResponseSchema,
    DescribeCustomMetricResponse: DescribeCustomMetricResponseSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    MetricName: MetricNameSchema,
    ResourceAlreadyExistsException: ResourceAlreadyExistsExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagValue: TagValueSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
    UpdateCustomMetricResponse: UpdateCustomMetricResponseSchema,
  })
  .get('/custom-metric/:metricName', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: CustomMetricModel.DescribeCustomMetricParams,
    headers: CustomMetricModel.DescribeCustomMetricHeaders,
    response: {
      200: 'DescribeCustomMetricResponse',
      480: 'InvalidRequestException',
      481: 'ResourceNotFoundException',
      482: 'ThrottlingException',
      483: 'InternalFailureException',
    },
    detail: {
      tags: [],
      description:
        '<p> Gets information about a Device Defender detect custom metric. </p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DescribeCustomMetric</a> action.</p>',
      operationId: 'DescribeCustomMetric',
    },
  })
  .post('/custom-metric/:metricName', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: CustomMetricModel.CreateCustomMetricParams,
    headers: CustomMetricModel.CreateCustomMetricHeaders,
    body: CustomMetricModel.CreateCustomMetricBody,
    response: {
      200: 'CreateCustomMetricResponse',
      480: 'InvalidRequestException',
      481: 'LimitExceededException',
      482: 'ResourceAlreadyExistsException',
      483: 'ThrottlingException',
      484: 'InternalFailureException',
    },
    detail: {
      tags: [],
      description:
        '<p> Use this API to define a Custom Metric published by your devices to Device Defender. </p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CreateCustomMetric</a> action.</p>',
      operationId: 'CreateCustomMetric',
    },
  })
  .delete('/custom-metric/:metricName', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: CustomMetricModel.DeleteCustomMetricParams,
    headers: CustomMetricModel.DeleteCustomMetricHeaders,
    response: {
      200: 'DeleteCustomMetricResponse',
      480: 'InvalidRequestException',
      481: 'ThrottlingException',
      482: 'InternalFailureException',
    },
    detail: {
      tags: [],
      description:
        '<p> Deletes a Device Defender detect custom metric. </p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DeleteCustomMetric</a> action.</p> <note> <p>Before you can delete a custom metric, you must first remove the custom metric from all security profiles it\'s a part of. The security profile associated with the custom metric can be found using the <a href="https://docs.aws.amazon.com/iot/latest/apireference/API_ListSecurityProfiles.html">ListSecurityProfiles</a> API with <code>metricName</code> set to your custom metric name.</p> </note>',
      operationId: 'DeleteCustomMetric',
    },
  })
  .patch('/custom-metric/:metricName', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: CustomMetricModel.UpdateCustomMetricParams,
    headers: CustomMetricModel.UpdateCustomMetricHeaders,
    body: CustomMetricModel.UpdateCustomMetricBody,
    response: {
      200: 'UpdateCustomMetricResponse',
      480: 'InvalidRequestException',
      481: 'ResourceNotFoundException',
      482: 'ThrottlingException',
      483: 'InternalFailureException',
    },
    detail: {
      tags: [],
      description:
        '<p>Updates a Device Defender detect custom metric. </p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">UpdateCustomMetric</a> action.</p>',
      operationId: 'UpdateCustomMetric',
    },
  })
