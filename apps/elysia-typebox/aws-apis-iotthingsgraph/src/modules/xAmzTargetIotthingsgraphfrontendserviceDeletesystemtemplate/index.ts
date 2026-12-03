import { Elysia } from 'elysia'
import {
  DeleteSystemTemplateRequestSchema,
  DeleteSystemTemplateResponseSchema,
  InternalFailureExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceInUseExceptionSchema,
  ThrottlingExceptionSchema,
  UrnSchema,
} from '../../components/schemas'
import { XAmzTargetIotthingsgraphfrontendserviceDeletesystemtemplateModel } from './model'

export const xAmzTargetIotthingsgraphfrontendserviceDeletesystemtemplate = new Elysia()
  .model({
    DeleteSystemTemplateRequest: DeleteSystemTemplateRequestSchema,
    DeleteSystemTemplateResponse: DeleteSystemTemplateResponseSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Urn: UrnSchema,
  })
  .post(
    '/#X-Amz-Target=IotThingsGraphFrontEndService.DeleteSystemTemplate',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetIotthingsgraphfrontendserviceDeletesystemtemplateModel.DeleteSystemTemplateHeaders,
      body: 'DeleteSystemTemplateRequest',
      response: {
        200: 'DeleteSystemTemplateResponse',
        480: 'InvalidRequestException',
        481: 'ThrottlingException',
        482: 'InternalFailureException',
        483: 'ResourceInUseException',
      },
      detail: {
        tags: [],
        description:
          "Deletes a system. New deployments can't contain the system after its deletion. Existing deployments that contain the system will continue to work because they use a snapshot of the system that is taken when it is deployed.",
        operationId: 'DeleteSystemTemplate',
      },
    },
  )
