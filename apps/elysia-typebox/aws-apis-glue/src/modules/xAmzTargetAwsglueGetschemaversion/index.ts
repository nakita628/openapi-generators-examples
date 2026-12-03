import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  CreatedTimestampSchema,
  DataFormatSchema,
  EntityNotFoundExceptionSchema,
  GetSchemaVersionInputSchema,
  GetSchemaVersionResponseSchema,
  GlueResourceArnSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  LatestSchemaVersionBooleanSchema,
  SchemaDefinitionStringSchema,
  SchemaIdSchema,
  SchemaRegistryNameStringSchema,
  SchemaVersionIdStringSchema,
  SchemaVersionNumberSchema,
  SchemaVersionStatusSchema,
  VersionLongNumberSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueGetschemaversionModel } from './model'

export const xAmzTargetAwsglueGetschemaversion = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    CreatedTimestamp: CreatedTimestampSchema,
    DataFormat: DataFormatSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    GetSchemaVersionInput: GetSchemaVersionInputSchema,
    GetSchemaVersionResponse: GetSchemaVersionResponseSchema,
    GlueResourceArn: GlueResourceArnSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    LatestSchemaVersionBoolean: LatestSchemaVersionBooleanSchema,
    SchemaDefinitionString: SchemaDefinitionStringSchema,
    SchemaId: SchemaIdSchema,
    SchemaRegistryNameString: SchemaRegistryNameStringSchema,
    SchemaVersionIdString: SchemaVersionIdStringSchema,
    SchemaVersionNumber: SchemaVersionNumberSchema,
    SchemaVersionStatus: SchemaVersionStatusSchema,
    VersionLongNumber: VersionLongNumberSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.GetSchemaVersion', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueGetschemaversionModel.GetSchemaVersionHeaders,
    body: 'GetSchemaVersionInput',
    response: {
      200: 'GetSchemaVersionResponse',
      480: 'InvalidInputException',
      481: 'AccessDeniedException',
      482: 'EntityNotFoundException',
      483: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        'Get the specified schema by its unique ID assigned when a version of the schema is created or registered. Schema versions in Deleted status will not be included in the results.',
      operationId: 'GetSchemaVersion',
    },
  })
