import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConcurrentModificationExceptionSchema,
  EntityNotFoundExceptionSchema,
  GlueResourceArnSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  RegisterSchemaVersionInputSchema,
  RegisterSchemaVersionResponseSchema,
  ResourceNumberLimitExceededExceptionSchema,
  SchemaDefinitionStringSchema,
  SchemaIdSchema,
  SchemaRegistryNameStringSchema,
  SchemaVersionIdStringSchema,
  SchemaVersionStatusSchema,
  VersionLongNumberSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueRegisterschemaversionModel } from './model'

export const xAmzTargetAwsglueRegisterschemaversion = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    GlueResourceArn: GlueResourceArnSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    RegisterSchemaVersionInput: RegisterSchemaVersionInputSchema,
    RegisterSchemaVersionResponse: RegisterSchemaVersionResponseSchema,
    ResourceNumberLimitExceededException: ResourceNumberLimitExceededExceptionSchema,
    SchemaDefinitionString: SchemaDefinitionStringSchema,
    SchemaId: SchemaIdSchema,
    SchemaRegistryNameString: SchemaRegistryNameStringSchema,
    SchemaVersionIdString: SchemaVersionIdStringSchema,
    SchemaVersionStatus: SchemaVersionStatusSchema,
    VersionLongNumber: VersionLongNumberSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.RegisterSchemaVersion', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueRegisterschemaversionModel.RegisterSchemaVersionHeaders,
    body: 'RegisterSchemaVersionInput',
    response: {
      200: 'RegisterSchemaVersionResponse',
      480: 'InvalidInputException',
      481: 'AccessDeniedException',
      482: 'EntityNotFoundException',
      483: 'ResourceNumberLimitExceededException',
      484: 'ConcurrentModificationException',
      485: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        '<p>Adds a new version to the existing schema. Returns an error if new version of schema does not meet the compatibility requirements of the schema set. This API will not create a new schema set and will return a 404 error if the schema set is not already present in the Schema Registry.</p> <p>If this is the first schema definition to be registered in the Schema Registry, this API will store the schema version and return immediately. Otherwise, this call has the potential to run longer than other operations due to compatibility modes. You can call the <code>GetSchemaVersion</code> API with the <code>SchemaVersionId</code> to check compatibility modes.</p> <p>If the same schema definition is already stored in Schema Registry as a version, the schema ID of the existing schema is returned to the caller.</p>',
      operationId: 'RegisterSchemaVersion',
    },
  })
