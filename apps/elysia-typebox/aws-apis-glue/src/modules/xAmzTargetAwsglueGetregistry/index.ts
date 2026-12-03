import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  CreatedTimestampSchema,
  DescriptionStringSchema,
  EntityNotFoundExceptionSchema,
  GetRegistryInputSchema,
  GetRegistryResponseSchema,
  GlueResourceArnSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  RegistryIdSchema,
  RegistryStatusSchema,
  SchemaRegistryNameStringSchema,
  UpdatedTimestampSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueGetregistryModel } from './model'

export const xAmzTargetAwsglueGetregistry = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    CreatedTimestamp: CreatedTimestampSchema,
    DescriptionString: DescriptionStringSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    GetRegistryInput: GetRegistryInputSchema,
    GetRegistryResponse: GetRegistryResponseSchema,
    GlueResourceArn: GlueResourceArnSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    RegistryId: RegistryIdSchema,
    RegistryStatus: RegistryStatusSchema,
    SchemaRegistryNameString: SchemaRegistryNameStringSchema,
    UpdatedTimestamp: UpdatedTimestampSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.GetRegistry', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueGetregistryModel.GetRegistryHeaders,
    body: 'GetRegistryInput',
    response: {
      200: 'GetRegistryResponse',
      480: 'InvalidInputException',
      481: 'AccessDeniedException',
      482: 'EntityNotFoundException',
      483: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description: 'Describes the specified registry in detail.',
      operationId: 'GetRegistry',
    },
  })
