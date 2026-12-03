import { Elysia } from 'elysia'
import {
  DeleteSystemInstanceRequestSchema,
  DeleteSystemInstanceResponseSchema,
  InternalFailureExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceInUseExceptionSchema,
  ThrottlingExceptionSchema,
  UrnSchema,
} from '../../components/schemas'
import { XAmzTargetIotthingsgraphfrontendserviceDeletesysteminstanceModel } from './model'

export const xAmzTargetIotthingsgraphfrontendserviceDeletesysteminstance = new Elysia()
  .model({
    DeleteSystemInstanceRequest: DeleteSystemInstanceRequestSchema,
    DeleteSystemInstanceResponse: DeleteSystemInstanceResponseSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Urn: UrnSchema,
  })
  .post(
    '/#X-Amz-Target=IotThingsGraphFrontEndService.DeleteSystemInstance',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetIotthingsgraphfrontendserviceDeletesysteminstanceModel.DeleteSystemInstanceHeaders,
      body: 'DeleteSystemInstanceRequest',
      response: {
        200: 'DeleteSystemInstanceResponse',
        480: 'InvalidRequestException',
        481: 'ThrottlingException',
        482: 'InternalFailureException',
        483: 'ResourceInUseException',
      },
      detail: {
        tags: [],
        description:
          '<p>Deletes a system instance. Only system instances that have never been deployed, or that have been undeployed can be deleted.</p> <p>Users can create a new system instance that has the same ID as a deleted system instance.</p>',
        operationId: 'DeleteSystemInstance',
      },
    },
  )
