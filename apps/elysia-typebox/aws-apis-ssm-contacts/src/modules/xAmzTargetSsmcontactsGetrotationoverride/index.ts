import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DateTimeSchema,
  GetRotationOverrideRequestSchema,
  GetRotationOverrideResultSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  SsmContactsArnSchema,
  SsmContactsArnListSchema,
  ThrottlingExceptionSchema,
  UuidSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetSsmcontactsGetrotationoverrideModel } from './model'

export const xAmzTargetSsmcontactsGetrotationoverride = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    DateTime: DateTimeSchema,
    GetRotationOverrideRequest: GetRotationOverrideRequestSchema,
    GetRotationOverrideResult: GetRotationOverrideResultSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SsmContactsArn: SsmContactsArnSchema,
    SsmContactsArnList: SsmContactsArnListSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Uuid: UuidSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=SSMContacts.GetRotationOverride', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSsmcontactsGetrotationoverrideModel.GetRotationOverrideHeaders,
    body: 'GetRotationOverrideRequest',
    response: {
      200: 'GetRotationOverrideResult',
      480: 'AccessDeniedException',
      481: 'InternalServerException',
      482: 'ResourceNotFoundException',
      483: 'ThrottlingException',
      484: 'ValidationException',
    },
    detail: {
      tags: [],
      description: 'Retrieves information about an override to an on-call rotation.',
      operationId: 'GetRotationOverride',
    },
  })
