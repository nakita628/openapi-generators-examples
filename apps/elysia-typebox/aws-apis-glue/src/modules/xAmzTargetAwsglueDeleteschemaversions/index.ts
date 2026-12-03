import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConcurrentModificationExceptionSchema,
  DeleteSchemaVersionsInputSchema,
  DeleteSchemaVersionsResponseSchema,
  EntityNotFoundExceptionSchema,
  ErrorCodeStringSchema,
  ErrorDetailsSchema,
  ErrorMessageStringSchema,
  GlueResourceArnSchema,
  InvalidInputExceptionSchema,
  SchemaIdSchema,
  SchemaRegistryNameStringSchema,
  SchemaVersionErrorItemSchema,
  SchemaVersionErrorListSchema,
  VersionLongNumberSchema,
  VersionsStringSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueDeleteschemaversionsModel } from './model'

export const xAmzTargetAwsglueDeleteschemaversions = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    DeleteSchemaVersionsInput: DeleteSchemaVersionsInputSchema,
    DeleteSchemaVersionsResponse: DeleteSchemaVersionsResponseSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    ErrorCodeString: ErrorCodeStringSchema,
    ErrorDetails: ErrorDetailsSchema,
    ErrorMessageString: ErrorMessageStringSchema,
    GlueResourceArn: GlueResourceArnSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    SchemaId: SchemaIdSchema,
    SchemaRegistryNameString: SchemaRegistryNameStringSchema,
    SchemaVersionErrorItem: SchemaVersionErrorItemSchema,
    SchemaVersionErrorList: SchemaVersionErrorListSchema,
    VersionLongNumber: VersionLongNumberSchema,
    VersionsString: VersionsStringSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.DeleteSchemaVersions', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueDeleteschemaversionsModel.DeleteSchemaVersionsHeaders,
    body: 'DeleteSchemaVersionsInput',
    response: {
      200: 'DeleteSchemaVersionsResponse',
      480: 'InvalidInputException',
      481: 'EntityNotFoundException',
      482: 'AccessDeniedException',
      483: 'ConcurrentModificationException',
    },
    detail: {
      tags: [],
      description:
        '<p>Remove versions from the specified schema. A version number or range may be supplied. If the compatibility mode forbids deleting of a version that is necessary, such as BACKWARDS_FULL, an error is returned. Calling the <code>GetSchemaVersions</code> API after this call will list the status of the deleted versions.</p> <p>When the range of version numbers contain check pointed version, the API will return a 409 conflict and will not proceed with the deletion. You have to remove the checkpoint first using the <code>DeleteSchemaCheckpoint</code> API before using this API.</p> <p>You cannot use the <code>DeleteSchemaVersions</code> API to delete the first schema version in the schema set. The first schema version can only be deleted by the <code>DeleteSchema</code> API. This operation will also delete the attached <code>SchemaVersionMetadata</code> under the schema versions. Hard deletes will be enforced on the database.</p> <p>If the compatibility mode forbids deleting of a version that is necessary, such as BACKWARDS_FULL, an error is returned.</p>',
      operationId: 'DeleteSchemaVersions',
    },
  })
