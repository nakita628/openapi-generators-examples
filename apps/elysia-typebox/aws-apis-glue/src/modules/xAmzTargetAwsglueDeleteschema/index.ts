import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConcurrentModificationExceptionSchema,
  DeleteSchemaInputSchema,
  DeleteSchemaResponseSchema,
  EntityNotFoundExceptionSchema,
  GlueResourceArnSchema,
  InvalidInputExceptionSchema,
  SchemaIdSchema,
  SchemaRegistryNameStringSchema,
  SchemaStatusSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueDeleteschemaModel } from './model'

export const xAmzTargetAwsglueDeleteschema = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    DeleteSchemaInput: DeleteSchemaInputSchema,
    DeleteSchemaResponse: DeleteSchemaResponseSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    GlueResourceArn: GlueResourceArnSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    SchemaId: SchemaIdSchema,
    SchemaRegistryNameString: SchemaRegistryNameStringSchema,
    SchemaStatus: SchemaStatusSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.DeleteSchema', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueDeleteschemaModel.DeleteSchemaHeaders,
    body: 'DeleteSchemaInput',
    response: {
      200: 'DeleteSchemaResponse',
      480: 'InvalidInputException',
      481: 'EntityNotFoundException',
      482: 'AccessDeniedException',
      483: 'ConcurrentModificationException',
    },
    detail: {
      tags: [],
      description:
        'Deletes the entire schema set, including the schema set and all of its versions. To get the status of the delete operation, you can call <code>GetSchema</code> API after the asynchronous call. Deleting a registry will deactivate all online operations for the schema, such as the <code>GetSchemaByDefinition</code>, and <code>RegisterSchemaVersion</code> APIs.',
      operationId: 'DeleteSchema',
    },
  })
