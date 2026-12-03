import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ClientRequestTokenSchema,
  CollectionIdSchema,
  ConflictExceptionSchema,
  CreateUserRequestSchema,
  CreateUserResponseSchema,
  IdempotentParameterMismatchExceptionSchema,
  InternalServerErrorSchema,
  InvalidParameterExceptionSchema,
  ProvisionedThroughputExceededExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  ThrottlingExceptionSchema,
  UserIdSchema,
} from '../../components/schemas'
import { XAmzTargetRekognitionserviceCreateuserModel } from './model'

export const xAmzTargetRekognitionserviceCreateuser = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ClientRequestToken: ClientRequestTokenSchema,
    CollectionId: CollectionIdSchema,
    ConflictException: ConflictExceptionSchema,
    CreateUserRequest: CreateUserRequestSchema,
    CreateUserResponse: CreateUserResponseSchema,
    IdempotentParameterMismatchException: IdempotentParameterMismatchExceptionSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ProvisionedThroughputExceededException: ProvisionedThroughputExceededExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UserId: UserIdSchema,
  })
  .post('/#X-Amz-Target=RekognitionService.CreateUser', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetRekognitionserviceCreateuserModel.CreateUserHeaders,
    body: 'CreateUserRequest',
    response: {
      200: 'CreateUserResponse',
      480: 'InvalidParameterException',
      481: 'ConflictException',
      482: 'ResourceNotFoundException',
      483: 'ServiceQuotaExceededException',
      484: 'ProvisionedThroughputExceededException',
      485: 'IdempotentParameterMismatchException',
      486: 'AccessDeniedException',
      487: 'InternalServerError',
      488: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a new User within a collection specified by <code>CollectionId</code>. Takes <code>UserId</code> as a parameter, which is a user provided ID which should be unique within the collection. The provided <code>UserId</code> will alias the system generated UUID to make the <code>UserId</code> more user friendly. </p> <p>Uses a <code>ClientToken</code>, an idempotency token that ensures a call to <code>CreateUser</code> completes only once. If the value is not supplied, the AWS SDK generates an idempotency token for the requests. This prevents retries after a network error results from making multiple <code>CreateUser</code> calls. </p>',
      operationId: 'CreateUser',
    },
  })
