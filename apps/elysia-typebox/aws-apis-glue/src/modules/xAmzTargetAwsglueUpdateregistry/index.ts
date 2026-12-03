import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConcurrentModificationExceptionSchema,
  DescriptionStringSchema,
  EntityNotFoundExceptionSchema,
  GlueResourceArnSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  RegistryIdSchema,
  SchemaRegistryNameStringSchema,
  UpdateRegistryInputSchema,
  UpdateRegistryResponseSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueUpdateregistryModel } from './model'

export const xAmzTargetAwsglueUpdateregistry = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    DescriptionString: DescriptionStringSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    GlueResourceArn: GlueResourceArnSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    RegistryId: RegistryIdSchema,
    SchemaRegistryNameString: SchemaRegistryNameStringSchema,
    UpdateRegistryInput: UpdateRegistryInputSchema,
    UpdateRegistryResponse: UpdateRegistryResponseSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.UpdateRegistry', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueUpdateregistryModel.UpdateRegistryHeaders,
    body: 'UpdateRegistryInput',
    response: {
      200: 'UpdateRegistryResponse',
      480: 'InvalidInputException',
      481: 'AccessDeniedException',
      482: 'EntityNotFoundException',
      483: 'ConcurrentModificationException',
      484: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        'Updates an existing registry which is used to hold a collection of schemas. The updated properties relate to the registry, and do not modify any of the schemas within the registry. ',
      operationId: 'UpdateRegistry',
    },
  })
