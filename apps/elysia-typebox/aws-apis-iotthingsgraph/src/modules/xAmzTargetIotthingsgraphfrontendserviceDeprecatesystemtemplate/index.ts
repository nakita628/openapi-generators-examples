import { Elysia } from 'elysia'
import {
  DeprecateSystemTemplateRequestSchema,
  DeprecateSystemTemplateResponseSchema,
  InternalFailureExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  UrnSchema,
} from '../../components/schemas'
import { XAmzTargetIotthingsgraphfrontendserviceDeprecatesystemtemplateModel } from './model'

export const xAmzTargetIotthingsgraphfrontendserviceDeprecatesystemtemplate = new Elysia()
  .model({
    DeprecateSystemTemplateRequest: DeprecateSystemTemplateRequestSchema,
    DeprecateSystemTemplateResponse: DeprecateSystemTemplateResponseSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Urn: UrnSchema,
  })
  .post(
    '/#X-Amz-Target=IotThingsGraphFrontEndService.DeprecateSystemTemplate',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetIotthingsgraphfrontendserviceDeprecatesystemtemplateModel.DeprecateSystemTemplateHeaders,
      body: 'DeprecateSystemTemplateRequest',
      response: {
        200: 'DeprecateSystemTemplateResponse',
        480: 'InvalidRequestException',
        481: 'ThrottlingException',
        482: 'InternalFailureException',
        483: 'ResourceNotFoundException',
      },
      detail: {
        tags: [],
        description: 'Deprecates the specified system.',
        operationId: 'DeprecateSystemTemplate',
      },
    },
  )
