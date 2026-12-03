import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AlreadyExistsExceptionSchema,
  EntityNotFoundExceptionSchema,
  GlueResourceArnSchema,
  InvalidInputExceptionSchema,
  LatestSchemaVersionBooleanSchema,
  MetadataKeyStringSchema,
  MetadataKeyValuePairSchema,
  MetadataValueStringSchema,
  PutSchemaVersionMetadataInputSchema,
  PutSchemaVersionMetadataResponseSchema,
  ResourceNumberLimitExceededExceptionSchema,
  SchemaIdSchema,
  SchemaRegistryNameStringSchema,
  SchemaVersionIdStringSchema,
  SchemaVersionNumberSchema,
  VersionLongNumberSchema,
} from '../../components/schemas'
import { XAmzTargetAwsgluePutschemaversionmetadataModel } from './model'

export const xAmzTargetAwsgluePutschemaversionmetadata = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AlreadyExistsException: AlreadyExistsExceptionSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    GlueResourceArn: GlueResourceArnSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    LatestSchemaVersionBoolean: LatestSchemaVersionBooleanSchema,
    MetadataKeyString: MetadataKeyStringSchema,
    MetadataKeyValuePair: MetadataKeyValuePairSchema,
    MetadataValueString: MetadataValueStringSchema,
    PutSchemaVersionMetadataInput: PutSchemaVersionMetadataInputSchema,
    PutSchemaVersionMetadataResponse: PutSchemaVersionMetadataResponseSchema,
    ResourceNumberLimitExceededException: ResourceNumberLimitExceededExceptionSchema,
    SchemaId: SchemaIdSchema,
    SchemaRegistryNameString: SchemaRegistryNameStringSchema,
    SchemaVersionIdString: SchemaVersionIdStringSchema,
    SchemaVersionNumber: SchemaVersionNumberSchema,
    VersionLongNumber: VersionLongNumberSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.PutSchemaVersionMetadata', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsgluePutschemaversionmetadataModel.PutSchemaVersionMetadataHeaders,
    body: 'PutSchemaVersionMetadataInput',
    response: {
      200: 'PutSchemaVersionMetadataResponse',
      480: 'InvalidInputException',
      481: 'AccessDeniedException',
      482: 'AlreadyExistsException',
      483: 'EntityNotFoundException',
      484: 'ResourceNumberLimitExceededException',
    },
    detail: {
      tags: [],
      description:
        'Puts the metadata key value pair for a specified schema version ID. A maximum of 10 key value pairs will be allowed per schema version. They can be added over one or more calls.',
      operationId: 'PutSchemaVersionMetadata',
    },
  })
