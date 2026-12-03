import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  EmptyNextTokenSchema,
  InternalServerExceptionSchema,
  ListEnvironmentProvisionedResourcesInputSchema,
  ListEnvironmentProvisionedResourcesOutputSchema,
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
import { XAmzTargetAwsproton20200720ListenvironmentprovisionedresourcesModel } from './model'

export const xAmzTargetAwsproton20200720Listenvironmentprovisionedresources = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    EmptyNextToken: EmptyNextTokenSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListEnvironmentProvisionedResourcesInput: ListEnvironmentProvisionedResourcesInputSchema,
    ListEnvironmentProvisionedResourcesOutput: ListEnvironmentProvisionedResourcesOutputSchema,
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
    '/#X-Amz-Target=AwsProton20200720.ListEnvironmentProvisionedResources',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAwsproton20200720ListenvironmentprovisionedresourcesModel.ListEnvironmentProvisionedResourcesQuery,
      headers:
        XAmzTargetAwsproton20200720ListenvironmentprovisionedresourcesModel.ListEnvironmentProvisionedResourcesHeaders,
      body: 'ListEnvironmentProvisionedResourcesInput',
      response: {
        200: 'ListEnvironmentProvisionedResourcesOutput',
        480: 'ValidationException',
        481: 'AccessDeniedException',
        482: 'ThrottlingException',
        483: 'ResourceNotFoundException',
        484: 'InternalServerException',
      },
      detail: {
        tags: [],
        description: 'List the provisioned resources for your environment.',
        operationId: 'ListEnvironmentProvisionedResources',
      },
    },
  )
