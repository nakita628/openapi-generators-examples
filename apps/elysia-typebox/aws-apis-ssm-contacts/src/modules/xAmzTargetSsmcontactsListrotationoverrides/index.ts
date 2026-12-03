import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DateTimeSchema,
  InternalServerExceptionSchema,
  ListRotationOverridesRequestSchema,
  ListRotationOverridesResultSchema,
  MaxResultsSchema,
  PaginationTokenSchema,
  ResourceNotFoundExceptionSchema,
  RotationOverrideSchema,
  RotationOverridesSchema,
  SsmContactsArnSchema,
  SsmContactsArnListSchema,
  ThrottlingExceptionSchema,
  UuidSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetSsmcontactsListrotationoverridesModel } from './model'

export const xAmzTargetSsmcontactsListrotationoverrides = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    DateTime: DateTimeSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListRotationOverridesRequest: ListRotationOverridesRequestSchema,
    ListRotationOverridesResult: ListRotationOverridesResultSchema,
    MaxResults: MaxResultsSchema,
    PaginationToken: PaginationTokenSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    RotationOverride: RotationOverrideSchema,
    RotationOverrides: RotationOverridesSchema,
    SsmContactsArn: SsmContactsArnSchema,
    SsmContactsArnList: SsmContactsArnListSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Uuid: UuidSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=SSMContacts.ListRotationOverrides', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetSsmcontactsListrotationoverridesModel.ListRotationOverridesQuery,
    headers: XAmzTargetSsmcontactsListrotationoverridesModel.ListRotationOverridesHeaders,
    body: 'ListRotationOverridesRequest',
    response: {
      200: 'ListRotationOverridesResult',
      480: 'AccessDeniedException',
      481: 'InternalServerException',
      482: 'ResourceNotFoundException',
      483: 'ThrottlingException',
      484: 'ValidationException',
    },
    detail: {
      tags: [],
      description: 'Retrieves a list of overrides currently specified for an on-call rotation.',
      operationId: 'ListRotationOverrides',
    },
  })
