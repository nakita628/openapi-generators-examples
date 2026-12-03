import { Elysia, t } from 'elysia'
import {
  DateSchema,
  DestinationArnSchema,
  DestinationConfigSchema,
  FunctionArnSchema,
  FunctionEventInvokeConfigSchema,
  FunctionEventInvokeConfigListSchema,
  InvalidParameterValueExceptionSchema,
  ListFunctionEventInvokeConfigsResponseSchema,
  MaximumEventAgeInSecondsSchema,
  MaximumRetryAttemptsSchema,
  OnFailureSchema,
  OnSuccessSchema,
  ResourceConflictExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ServiceExceptionSchema,
  StringSchema,
  TooManyRequestsExceptionSchema,
} from '../../components/schemas'
import { _20190925Model } from './model'

export const _20190925 = new Elysia()
  .model({
    Date: DateSchema,
    DestinationArn: DestinationArnSchema,
    DestinationConfig: DestinationConfigSchema,
    FunctionArn: FunctionArnSchema,
    FunctionEventInvokeConfig: FunctionEventInvokeConfigSchema,
    FunctionEventInvokeConfigList: FunctionEventInvokeConfigListSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    ListFunctionEventInvokeConfigsResponse: ListFunctionEventInvokeConfigsResponseSchema,
    MaximumEventAgeInSeconds: MaximumEventAgeInSecondsSchema,
    MaximumRetryAttempts: MaximumRetryAttemptsSchema,
    OnFailure: OnFailureSchema,
    OnSuccess: OnSuccessSchema,
    ResourceConflictException: ResourceConflictExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceException: ServiceExceptionSchema,
    String: StringSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
  })
  .get(
    '/2019-09-25/functions/:FunctionName/event-invoke-config',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: _20190925Model.GetFunctionEventInvokeConfigParams,
      query: _20190925Model.GetFunctionEventInvokeConfigQuery,
      headers: _20190925Model.GetFunctionEventInvokeConfigHeaders,
      response: {
        200: 'FunctionEventInvokeConfig',
        480: 'ServiceException',
        481: 'ResourceNotFoundException',
        482: 'InvalidParameterValueException',
        483: 'TooManyRequestsException',
      },
      detail: {
        tags: [],
        description:
          '<p>Retrieves the configuration for asynchronous invocation for a function, version, or alias.</p> <p>To configure options for asynchronous invocation, use <a>PutFunctionEventInvokeConfig</a>.</p>',
        operationId: 'GetFunctionEventInvokeConfig',
      },
    },
  )
  .put(
    '/2019-09-25/functions/:FunctionName/event-invoke-config',
    ({ params, query, headers, body }) => { throw new Error('Not implemented') },
    {
      params: _20190925Model.PutFunctionEventInvokeConfigParams,
      query: _20190925Model.PutFunctionEventInvokeConfigQuery,
      headers: _20190925Model.PutFunctionEventInvokeConfigHeaders,
      body: _20190925Model.PutFunctionEventInvokeConfigBody,
      response: {
        200: 'FunctionEventInvokeConfig',
        480: 'ServiceException',
        481: 'ResourceNotFoundException',
        482: 'InvalidParameterValueException',
        483: 'TooManyRequestsException',
        484: 'ResourceConflictException',
      },
      detail: {
        tags: [],
        description:
          '<p>Configures options for <a href="https://docs.aws.amazon.com/lambda/latest/dg/invocation-async.html">asynchronous invocation</a> on a function, version, or alias. If a configuration already exists for a function, version, or alias, this operation overwrites it. If you exclude any settings, they are removed. To set one option without affecting existing settings for other options, use <a>UpdateFunctionEventInvokeConfig</a>.</p> <p>By default, Lambda retries an asynchronous invocation twice if the function returns an error. It retains events in a queue for up to six hours. When an event fails all processing attempts or stays in the asynchronous invocation queue for too long, Lambda discards it. To retain discarded events, configure a dead-letter queue with <a>UpdateFunctionConfiguration</a>.</p> <p>To send an invocation record to a queue, topic, function, or event bus, specify a <a href="https://docs.aws.amazon.com/lambda/latest/dg/invocation-async.html#invocation-async-destinations">destination</a>. You can configure separate destinations for successful invocations (on-success) and events that fail all processing attempts (on-failure). You can configure destinations in addition to or instead of a dead-letter queue.</p>',
        operationId: 'PutFunctionEventInvokeConfig',
      },
    },
  )
  .post(
    '/2019-09-25/functions/:FunctionName/event-invoke-config',
    ({ params, query, headers, body }) => { throw new Error('Not implemented') },
    {
      params: _20190925Model.UpdateFunctionEventInvokeConfigParams,
      query: _20190925Model.UpdateFunctionEventInvokeConfigQuery,
      headers: _20190925Model.UpdateFunctionEventInvokeConfigHeaders,
      body: _20190925Model.UpdateFunctionEventInvokeConfigBody,
      response: {
        200: 'FunctionEventInvokeConfig',
        480: 'ServiceException',
        481: 'ResourceNotFoundException',
        482: 'InvalidParameterValueException',
        483: 'TooManyRequestsException',
        484: 'ResourceConflictException',
      },
      detail: {
        tags: [],
        description:
          '<p>Updates the configuration for asynchronous invocation for a function, version, or alias.</p> <p>To configure options for asynchronous invocation, use <a>PutFunctionEventInvokeConfig</a>.</p>',
        operationId: 'UpdateFunctionEventInvokeConfig',
      },
    },
  )
  .delete(
    '/2019-09-25/functions/:FunctionName/event-invoke-config',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: _20190925Model.DeleteFunctionEventInvokeConfigParams,
      query: _20190925Model.DeleteFunctionEventInvokeConfigQuery,
      headers: _20190925Model.DeleteFunctionEventInvokeConfigHeaders,
      response: {
        204: t.Void(),
        480: 'ServiceException',
        481: 'ResourceNotFoundException',
        482: 'InvalidParameterValueException',
        483: 'TooManyRequestsException',
        484: 'ResourceConflictException',
      },
      detail: {
        tags: [],
        description:
          '<p>Deletes the configuration for asynchronous invocation for a function, version, or alias.</p> <p>To configure options for asynchronous invocation, use <a>PutFunctionEventInvokeConfig</a>.</p>',
        operationId: 'DeleteFunctionEventInvokeConfig',
      },
    },
  )
  .get(
    '/2019-09-25/functions/:FunctionName/event-invoke-config/list',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: _20190925Model.ListFunctionEventInvokeConfigsParams,
      query: _20190925Model.ListFunctionEventInvokeConfigsQuery,
      headers: _20190925Model.ListFunctionEventInvokeConfigsHeaders,
      response: {
        200: 'ListFunctionEventInvokeConfigsResponse',
        480: 'InvalidParameterValueException',
        481: 'ResourceNotFoundException',
        482: 'TooManyRequestsException',
        483: 'ServiceException',
      },
      detail: {
        tags: [],
        description:
          '<p>Retrieves a list of configurations for asynchronous invocation for a function.</p> <p>To configure options for asynchronous invocation, use <a>PutFunctionEventInvokeConfig</a>.</p>',
        operationId: 'ListFunctionEventInvokeConfigs',
      },
    },
  )
