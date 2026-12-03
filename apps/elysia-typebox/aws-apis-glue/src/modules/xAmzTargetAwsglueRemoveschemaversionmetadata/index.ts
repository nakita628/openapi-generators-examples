import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  EntityNotFoundExceptionSchema,
  GlueResourceArnSchema,
  InvalidInputExceptionSchema,
  LatestSchemaVersionBooleanSchema,
  MetadataKeyStringSchema,
  MetadataKeyValuePairSchema,
  MetadataValueStringSchema,
  RemoveSchemaVersionMetadataInputSchema,
  RemoveSchemaVersionMetadataResponseSchema,
  SchemaIdSchema,
  SchemaRegistryNameStringSchema,
  SchemaVersionIdStringSchema,
  SchemaVersionNumberSchema,
  VersionLongNumberSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueRemoveschemaversionmetadataModel } from './model'

export const xAmzTargetAwsglueRemoveschemaversionmetadata = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    GlueResourceArn: GlueResourceArnSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    LatestSchemaVersionBoolean: LatestSchemaVersionBooleanSchema,
    MetadataKeyString: MetadataKeyStringSchema,
    MetadataKeyValuePair: MetadataKeyValuePairSchema,
    MetadataValueString: MetadataValueStringSchema,
    RemoveSchemaVersionMetadataInput: RemoveSchemaVersionMetadataInputSchema,
    RemoveSchemaVersionMetadataResponse: RemoveSchemaVersionMetadataResponseSchema,
    SchemaId: SchemaIdSchema,
    SchemaRegistryNameString: SchemaRegistryNameStringSchema,
    SchemaVersionIdString: SchemaVersionIdStringSchema,
    SchemaVersionNumber: SchemaVersionNumberSchema,
    VersionLongNumber: VersionLongNumberSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.RemoveSchemaVersionMetadata', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueRemoveschemaversionmetadataModel.RemoveSchemaVersionMetadataHeaders,
    body: 'RemoveSchemaVersionMetadataInput',
    response: {
      200: 'RemoveSchemaVersionMetadataResponse',
      480: 'InvalidInputException',
      481: 'AccessDeniedException',
      482: 'EntityNotFoundException',
    },
    detail: {
      tags: [],
      description:
        'Removes a key value pair from the schema version metadata for the specified schema version ID.',
      operationId: 'RemoveSchemaVersionMetadata',
    },
  })
