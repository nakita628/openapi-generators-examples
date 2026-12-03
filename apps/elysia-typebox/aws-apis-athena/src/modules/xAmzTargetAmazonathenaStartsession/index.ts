import { Elysia } from 'elysia'
import {
  CoordinatorDpuSizeSchema,
  DefaultExecutorDpuSizeSchema,
  DescriptionStringSchema,
  EngineConfigurationSchema,
  IdempotencyTokenSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  MaxConcurrentDpusSchema,
  NameStringSchema,
  ParametersMapSchema,
  ParametersMapValueSchema,
  ResourceNotFoundExceptionSchema,
  SessionAlreadyExistsExceptionSchema,
  SessionIdSchema,
  SessionIdleTimeoutInMinutesSchema,
  SessionStateSchema,
  StartSessionRequestSchema,
  StartSessionResponseSchema,
  TooManyRequestsExceptionSchema,
  WorkGroupNameSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonathenaStartsessionModel } from './model'

export const xAmzTargetAmazonathenaStartsession = new Elysia()
  .model({
    CoordinatorDpuSize: CoordinatorDpuSizeSchema,
    DefaultExecutorDpuSize: DefaultExecutorDpuSizeSchema,
    DescriptionString: DescriptionStringSchema,
    EngineConfiguration: EngineConfigurationSchema,
    IdempotencyToken: IdempotencyTokenSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    MaxConcurrentDpus: MaxConcurrentDpusSchema,
    NameString: NameStringSchema,
    ParametersMap: ParametersMapSchema,
    ParametersMapValue: ParametersMapValueSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SessionAlreadyExistsException: SessionAlreadyExistsExceptionSchema,
    SessionId: SessionIdSchema,
    SessionIdleTimeoutInMinutes: SessionIdleTimeoutInMinutesSchema,
    SessionState: SessionStateSchema,
    StartSessionRequest: StartSessionRequestSchema,
    StartSessionResponse: StartSessionResponseSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    WorkGroupName: WorkGroupNameSchema,
  })
  .post('/#X-Amz-Target=AmazonAthena.StartSession', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonathenaStartsessionModel.StartSessionHeaders,
    body: 'StartSessionRequest',
    response: {
      200: 'StartSessionResponse',
      480: 'InternalServerException',
      481: 'InvalidRequestException',
      482: 'ResourceNotFoundException',
      483: 'SessionAlreadyExistsException',
      484: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description:
        'Creates a session for running calculations within a workgroup. The session is ready when it reaches an <code>IDLE</code> state.',
      operationId: 'StartSession',
    },
  })
