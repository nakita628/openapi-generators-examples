import { Elysia } from 'elysia'
import {
  DeleteFlowTemplateRequestSchema,
  DeleteFlowTemplateResponseSchema,
  InternalFailureExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceInUseExceptionSchema,
  ThrottlingExceptionSchema,
  UrnSchema,
} from '../../components/schemas'
import { XAmzTargetIotthingsgraphfrontendserviceDeleteflowtemplateModel } from './model'

export const xAmzTargetIotthingsgraphfrontendserviceDeleteflowtemplate = new Elysia()
  .model({
    DeleteFlowTemplateRequest: DeleteFlowTemplateRequestSchema,
    DeleteFlowTemplateResponse: DeleteFlowTemplateResponseSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Urn: UrnSchema,
  })
  .post(
    '/#X-Amz-Target=IotThingsGraphFrontEndService.DeleteFlowTemplate',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetIotthingsgraphfrontendserviceDeleteflowtemplateModel.DeleteFlowTemplateHeaders,
      body: 'DeleteFlowTemplateRequest',
      response: {
        200: 'DeleteFlowTemplateResponse',
        480: 'InvalidRequestException',
        481: 'ThrottlingException',
        482: 'InternalFailureException',
        483: 'ResourceInUseException',
      },
      detail: {
        tags: [],
        description:
          'Deletes a workflow. Any new system or deployment that contains this workflow will fail to update or deploy. Existing deployments that contain the workflow will continue to run (since they use a snapshot of the workflow taken at the time of deployment).',
        operationId: 'DeleteFlowTemplate',
      },
    },
  )
