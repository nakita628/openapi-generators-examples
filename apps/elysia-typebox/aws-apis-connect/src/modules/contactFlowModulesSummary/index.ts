import { Elysia } from 'elysia'
import {
  ARNSchema,
  AccessDeniedExceptionSchema,
  ContactFlowModuleIdSchema,
  ContactFlowModuleNameSchema,
  ContactFlowModuleStateSchema,
  ContactFlowModuleSummarySchema,
  ContactFlowModulesSummaryListSchema,
  InternalServiceExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidRequestExceptionSchema,
  ListContactFlowModulesResponseSchema,
  NextTokenSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { ContactFlowModulesSummaryModel } from './model'

export const contactFlowModulesSummary = new Elysia()
  .model({
    ARN: ARNSchema,
    AccessDeniedException: AccessDeniedExceptionSchema,
    ContactFlowModuleId: ContactFlowModuleIdSchema,
    ContactFlowModuleName: ContactFlowModuleNameSchema,
    ContactFlowModuleState: ContactFlowModuleStateSchema,
    ContactFlowModuleSummary: ContactFlowModuleSummarySchema,
    ContactFlowModulesSummaryList: ContactFlowModulesSummaryListSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListContactFlowModulesResponse: ListContactFlowModulesResponseSchema,
    NextToken: NextTokenSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .get('/contact-flow-modules-summary/:InstanceId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ContactFlowModulesSummaryModel.ListContactFlowModulesParams,
    query: ContactFlowModulesSummaryModel.ListContactFlowModulesQuery,
    headers: ContactFlowModulesSummaryModel.ListContactFlowModulesHeaders,
    response: {
      200: 'ListContactFlowModulesResponse',
      480: 'AccessDeniedException',
      481: 'InvalidRequestException',
      482: 'InvalidParameterException',
      483: 'ResourceNotFoundException',
      484: 'ThrottlingException',
      485: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        'Provides information about the flow modules for the specified Amazon Connect instance.',
      operationId: 'ListContactFlowModules',
    },
  })
