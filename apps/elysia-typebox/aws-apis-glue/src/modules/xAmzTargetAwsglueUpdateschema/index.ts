import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  CompatibilitySchema,
  ConcurrentModificationExceptionSchema,
  DescriptionStringSchema,
  EntityNotFoundExceptionSchema,
  GlueResourceArnSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  LatestSchemaVersionBooleanSchema,
  SchemaIdSchema,
  SchemaRegistryNameStringSchema,
  SchemaVersionNumberSchema,
  UpdateSchemaInputSchema,
  UpdateSchemaResponseSchema,
  VersionLongNumberSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueUpdateschemaModel } from './model'

export const xAmzTargetAwsglueUpdateschema = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Compatibility: CompatibilitySchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    DescriptionString: DescriptionStringSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    GlueResourceArn: GlueResourceArnSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    LatestSchemaVersionBoolean: LatestSchemaVersionBooleanSchema,
    SchemaId: SchemaIdSchema,
    SchemaRegistryNameString: SchemaRegistryNameStringSchema,
    SchemaVersionNumber: SchemaVersionNumberSchema,
    UpdateSchemaInput: UpdateSchemaInputSchema,
    UpdateSchemaResponse: UpdateSchemaResponseSchema,
    VersionLongNumber: VersionLongNumberSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.UpdateSchema', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueUpdateschemaModel.UpdateSchemaHeaders,
    body: 'UpdateSchemaInput',
    response: {
      200: 'UpdateSchemaResponse',
      480: 'InvalidInputException',
      481: 'AccessDeniedException',
      482: 'EntityNotFoundException',
      483: 'ConcurrentModificationException',
      484: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        '<p>Updates the description, compatibility setting, or version checkpoint for a schema set.</p> <p>For updating the compatibility setting, the call will not validate compatibility for the entire set of schema versions with the new compatibility setting. If the value for <code>Compatibility</code> is provided, the <code>VersionNumber</code> (a checkpoint) is also required. The API will validate the checkpoint version number for consistency.</p> <p>If the value for the <code>VersionNumber</code> (checkpoint) is provided, <code>Compatibility</code> is optional and this can be used to set/reset a checkpoint for the schema.</p> <p>This update will happen only if the schema is in the AVAILABLE state.</p>',
      operationId: 'UpdateSchema',
    },
  })
