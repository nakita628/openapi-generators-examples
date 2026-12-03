import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  EntityNotFoundExceptionSchema,
  GetSchemaVersionsDiffInputSchema,
  GetSchemaVersionsDiffResponseSchema,
  GlueResourceArnSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  LatestSchemaVersionBooleanSchema,
  SchemaDefinitionDiffSchema,
  SchemaDiffTypeSchema,
  SchemaIdSchema,
  SchemaRegistryNameStringSchema,
  SchemaVersionNumberSchema,
  VersionLongNumberSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueGetschemaversionsdiffModel } from './model'

export const xAmzTargetAwsglueGetschemaversionsdiff = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    GetSchemaVersionsDiffInput: GetSchemaVersionsDiffInputSchema,
    GetSchemaVersionsDiffResponse: GetSchemaVersionsDiffResponseSchema,
    GlueResourceArn: GlueResourceArnSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    LatestSchemaVersionBoolean: LatestSchemaVersionBooleanSchema,
    SchemaDefinitionDiff: SchemaDefinitionDiffSchema,
    SchemaDiffType: SchemaDiffTypeSchema,
    SchemaId: SchemaIdSchema,
    SchemaRegistryNameString: SchemaRegistryNameStringSchema,
    SchemaVersionNumber: SchemaVersionNumberSchema,
    VersionLongNumber: VersionLongNumberSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.GetSchemaVersionsDiff', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueGetschemaversionsdiffModel.GetSchemaVersionsDiffHeaders,
    body: 'GetSchemaVersionsDiffInput',
    response: {
      200: 'GetSchemaVersionsDiffResponse',
      480: 'InvalidInputException',
      481: 'EntityNotFoundException',
      482: 'AccessDeniedException',
      483: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        '<p>Fetches the schema version difference in the specified difference type between two stored schema versions in the Schema Registry.</p> <p>This API allows you to compare two schema versions between two schema definitions under the same schema.</p>',
      operationId: 'GetSchemaVersionsDiff',
    },
  })
