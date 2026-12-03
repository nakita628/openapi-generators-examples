import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  EmptyNextTokenSchema,
  InternalServerExceptionSchema,
  ListServiceInstanceProvisionedResourcesInputSchema,
  ListServiceInstanceProvisionedResourcesOutputSchema,
  ProvisionedResourceSchema,
  ProvisionedResourceEngineSchema,
  ProvisionedResourceIdentifierSchema,
  ProvisionedResourceListSchema,
  ProvisionedResourceNameSchema,
  ResourceNameSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsproton20200720ListserviceinstanceprovisionedresourcesModel } from './model'

export const xAmzTargetAwsproton20200720Listserviceinstanceprovisionedresources = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    EmptyNextToken: EmptyNextTokenSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListServiceInstanceProvisionedResourcesInput:
      ListServiceInstanceProvisionedResourcesInputSchema,
    ListServiceInstanceProvisionedResourcesOutput:
      ListServiceInstanceProvisionedResourcesOutputSchema,
    ProvisionedResource: ProvisionedResourceSchema,
    ProvisionedResourceEngine: ProvisionedResourceEngineSchema,
    ProvisionedResourceIdentifier: ProvisionedResourceIdentifierSchema,
    ProvisionedResourceList: ProvisionedResourceListSchema,
    ProvisionedResourceName: ProvisionedResourceNameSchema,
    ResourceName: ResourceNameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AwsProton20200720.ListServiceInstanceProvisionedResources',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAwsproton20200720ListserviceinstanceprovisionedresourcesModel.ListServiceInstanceProvisionedResourcesQuery,
      headers:
        XAmzTargetAwsproton20200720ListserviceinstanceprovisionedresourcesModel.ListServiceInstanceProvisionedResourcesHeaders,
      body: 'ListServiceInstanceProvisionedResourcesInput',
      response: {
        200: 'ListServiceInstanceProvisionedResourcesOutput',
        480: 'ValidationException',
        481: 'AccessDeniedException',
        482: 'ThrottlingException',
        483: 'ResourceNotFoundException',
        484: 'InternalServerException',
      },
      detail: {
        tags: [],
        description: 'List provisioned resources for a service instance with details.',
        operationId: 'ListServiceInstanceProvisionedResources',
      },
    },
  )
