import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  CreatedTimestampSchema,
  DataFormatSchema,
  EntityNotFoundExceptionSchema,
  GetSchemaByDefinitionInputSchema,
  GetSchemaByDefinitionResponseSchema,
  GlueResourceArnSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  SchemaDefinitionStringSchema,
  SchemaIdSchema,
  SchemaRegistryNameStringSchema,
  SchemaVersionIdStringSchema,
  SchemaVersionStatusSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueGetschemabydefinitionModel } from './model'

export const xAmzTargetAwsglueGetschemabydefinition = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    CreatedTimestamp: CreatedTimestampSchema,
    DataFormat: DataFormatSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    GetSchemaByDefinitionInput: GetSchemaByDefinitionInputSchema,
    GetSchemaByDefinitionResponse: GetSchemaByDefinitionResponseSchema,
    GlueResourceArn: GlueResourceArnSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    SchemaDefinitionString: SchemaDefinitionStringSchema,
    SchemaId: SchemaIdSchema,
    SchemaRegistryNameString: SchemaRegistryNameStringSchema,
    SchemaVersionIdString: SchemaVersionIdStringSchema,
    SchemaVersionStatus: SchemaVersionStatusSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.GetSchemaByDefinition', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueGetschemabydefinitionModel.GetSchemaByDefinitionHeaders,
    body: 'GetSchemaByDefinitionInput',
    response: {
      200: 'GetSchemaByDefinitionResponse',
      480: 'InvalidInputException',
      481: 'AccessDeniedException',
      482: 'EntityNotFoundException',
      483: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        'Retrieves a schema by the <code>SchemaDefinition</code>. The schema definition is sent to the Schema Registry, canonicalized, and hashed. If the hash is matched within the scope of the <code>SchemaName</code> or ARN (or the default registry, if none is supplied), that schema’s metadata is returned. Otherwise, a 404 or NotFound error is returned. Schema versions in <code>Deleted</code> statuses will not be included in the results.',
      operationId: 'GetSchemaByDefinition',
    },
  })
