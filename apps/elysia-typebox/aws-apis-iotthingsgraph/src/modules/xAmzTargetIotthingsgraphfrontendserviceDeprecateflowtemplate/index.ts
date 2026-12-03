import { Elysia } from 'elysia'
import {
  DeprecateFlowTemplateRequestSchema,
  DeprecateFlowTemplateResponseSchema,
  InternalFailureExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  UrnSchema,
} from '../../components/schemas'
import { XAmzTargetIotthingsgraphfrontendserviceDeprecateflowtemplateModel } from './model'

export const xAmzTargetIotthingsgraphfrontendserviceDeprecateflowtemplate = new Elysia()
  .model({
    DeprecateFlowTemplateRequest: DeprecateFlowTemplateRequestSchema,
    DeprecateFlowTemplateResponse: DeprecateFlowTemplateResponseSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Urn: UrnSchema,
  })
  .post(
    '/#X-Amz-Target=IotThingsGraphFrontEndService.DeprecateFlowTemplate',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetIotthingsgraphfrontendserviceDeprecateflowtemplateModel.DeprecateFlowTemplateHeaders,
      body: 'DeprecateFlowTemplateRequest',
      response: {
        200: 'DeprecateFlowTemplateResponse',
        480: 'InvalidRequestException',
        481: 'ThrottlingException',
        482: 'InternalFailureException',
        483: 'ResourceNotFoundException',
      },
      detail: {
        tags: [],
        description:
          "Deprecates the specified workflow. This action marks the workflow for deletion. Deprecated flows can't be deployed, but existing deployments will continue to run.",
        operationId: 'DeprecateFlowTemplate',
      },
    },
  )
