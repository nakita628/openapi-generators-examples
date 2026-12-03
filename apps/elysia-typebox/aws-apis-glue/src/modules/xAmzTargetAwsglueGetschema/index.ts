import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  CompatibilitySchema,
  CreatedTimestampSchema,
  DataFormatSchema,
  DescriptionStringSchema,
  EntityNotFoundExceptionSchema,
  GetSchemaInputSchema,
  GetSchemaResponseSchema,
  GlueResourceArnSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  SchemaCheckpointNumberSchema,
  SchemaIdSchema,
  SchemaRegistryNameStringSchema,
  SchemaStatusSchema,
  UpdatedTimestampSchema,
  VersionLongNumberSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueGetschemaModel } from './model'

export const xAmzTargetAwsglueGetschema = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Compatibility: CompatibilitySchema,
    CreatedTimestamp: CreatedTimestampSchema,
    DataFormat: DataFormatSchema,
    DescriptionString: DescriptionStringSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    GetSchemaInput: GetSchemaInputSchema,
    GetSchemaResponse: GetSchemaResponseSchema,
    GlueResourceArn: GlueResourceArnSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    SchemaCheckpointNumber: SchemaCheckpointNumberSchema,
    SchemaId: SchemaIdSchema,
    SchemaRegistryNameString: SchemaRegistryNameStringSchema,
    SchemaStatus: SchemaStatusSchema,
    UpdatedTimestamp: UpdatedTimestampSchema,
    VersionLongNumber: VersionLongNumberSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.GetSchema', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueGetschemaModel.GetSchemaHeaders,
    body: 'GetSchemaInput',
    response: {
      200: 'GetSchemaResponse',
      480: 'InvalidInputException',
      481: 'AccessDeniedException',
      482: 'EntityNotFoundException',
      483: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description: 'Describes the specified schema in detail.',
      operationId: 'GetSchema',
    },
  })
