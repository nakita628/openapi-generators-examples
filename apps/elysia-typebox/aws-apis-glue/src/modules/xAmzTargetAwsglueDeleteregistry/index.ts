import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConcurrentModificationExceptionSchema,
  DeleteRegistryInputSchema,
  DeleteRegistryResponseSchema,
  EntityNotFoundExceptionSchema,
  GlueResourceArnSchema,
  InvalidInputExceptionSchema,
  RegistryIdSchema,
  RegistryStatusSchema,
  SchemaRegistryNameStringSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueDeleteregistryModel } from './model'

export const xAmzTargetAwsglueDeleteregistry = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    DeleteRegistryInput: DeleteRegistryInputSchema,
    DeleteRegistryResponse: DeleteRegistryResponseSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    GlueResourceArn: GlueResourceArnSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    RegistryId: RegistryIdSchema,
    RegistryStatus: RegistryStatusSchema,
    SchemaRegistryNameString: SchemaRegistryNameStringSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.DeleteRegistry', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueDeleteregistryModel.DeleteRegistryHeaders,
    body: 'DeleteRegistryInput',
    response: {
      200: 'DeleteRegistryResponse',
      480: 'InvalidInputException',
      481: 'EntityNotFoundException',
      482: 'AccessDeniedException',
      483: 'ConcurrentModificationException',
    },
    detail: {
      tags: [],
      description:
        'Delete the entire registry including schema and all of its versions. To get the status of the delete operation, you can call the <code>GetRegistry</code> API after the asynchronous call. Deleting a registry will deactivate all online operations for the registry such as the <code>UpdateRegistry</code>, <code>CreateSchema</code>, <code>UpdateSchema</code>, and <code>RegisterSchemaVersion</code> APIs. ',
      operationId: 'DeleteRegistry',
    },
  })
