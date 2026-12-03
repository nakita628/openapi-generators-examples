import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  CreateRotationOverrideRequestSchema,
  CreateRotationOverrideResultSchema,
  DateTimeSchema,
  IdempotencyTokenSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  RotationOverrideContactsArnListSchema,
  ServiceQuotaExceededExceptionSchema,
  SsmContactsArnSchema,
  ThrottlingExceptionSchema,
  UuidSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetSsmcontactsCreaterotationoverrideModel } from './model'

export const xAmzTargetSsmcontactsCreaterotationoverride = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    CreateRotationOverrideRequest: CreateRotationOverrideRequestSchema,
    CreateRotationOverrideResult: CreateRotationOverrideResultSchema,
    DateTime: DateTimeSchema,
    IdempotencyToken: IdempotencyTokenSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    RotationOverrideContactsArnList: RotationOverrideContactsArnListSchema,
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    SsmContactsArn: SsmContactsArnSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Uuid: UuidSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=SSMContacts.CreateRotationOverride', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSsmcontactsCreaterotationoverrideModel.CreateRotationOverrideHeaders,
    body: 'CreateRotationOverrideRequest',
    response: {
      200: 'CreateRotationOverrideResult',
      480: 'AccessDeniedException',
      481: 'InternalServerException',
      482: 'ResourceNotFoundException',
      483: 'ServiceQuotaExceededException',
      484: 'ThrottlingException',
      485: 'ValidationException',
    },
    detail: {
      tags: [],
      description: 'Creates an override for a rotation in an on-call schedule.',
      operationId: 'CreateRotationOverride',
    },
  })
