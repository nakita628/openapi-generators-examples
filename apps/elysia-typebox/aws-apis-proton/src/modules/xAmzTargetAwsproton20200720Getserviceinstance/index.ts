import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DeploymentStatusSchema,
  GetServiceInstanceInputSchema,
  GetServiceInstanceOutputSchema,
  InternalServerExceptionSchema,
  ResourceNameSchema,
  ResourceNotFoundExceptionSchema,
  ServiceInstanceSchema,
  ServiceInstanceArnSchema,
  SpecContentsSchema,
  StatusMessageSchema,
  StringSchema,
  TemplateVersionPartSchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsproton20200720GetserviceinstanceModel } from './model'

export const xAmzTargetAwsproton20200720Getserviceinstance = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    DeploymentStatus: DeploymentStatusSchema,
    GetServiceInstanceInput: GetServiceInstanceInputSchema,
    GetServiceInstanceOutput: GetServiceInstanceOutputSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceName: ResourceNameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceInstance: ServiceInstanceSchema,
    ServiceInstanceArn: ServiceInstanceArnSchema,
    SpecContents: SpecContentsSchema,
    StatusMessage: StatusMessageSchema,
    String: StringSchema,
    TemplateVersionPart: TemplateVersionPartSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=AwsProton20200720.GetServiceInstance', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsproton20200720GetserviceinstanceModel.GetServiceInstanceHeaders,
    body: 'GetServiceInstanceInput',
    response: {
      200: 'GetServiceInstanceOutput',
      480: 'ValidationException',
      481: 'AccessDeniedException',
      482: 'ThrottlingException',
      483: 'ResourceNotFoundException',
      484: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        'Get detailed data for a service instance. A service instance is an instantiation of service template and it runs in a specific environment.',
      operationId: 'GetServiceInstance',
    },
  })
