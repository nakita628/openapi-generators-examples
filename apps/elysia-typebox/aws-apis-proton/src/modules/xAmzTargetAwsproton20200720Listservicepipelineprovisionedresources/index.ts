import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  EmptyNextTokenSchema,
  InternalServerExceptionSchema,
  ListServicePipelineProvisionedResourcesInputSchema,
  ListServicePipelineProvisionedResourcesOutputSchema,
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
import { XAmzTargetAwsproton20200720ListservicepipelineprovisionedresourcesModel } from './model'

export const xAmzTargetAwsproton20200720Listservicepipelineprovisionedresources = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    EmptyNextToken: EmptyNextTokenSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListServicePipelineProvisionedResourcesInput:
      ListServicePipelineProvisionedResourcesInputSchema,
    ListServicePipelineProvisionedResourcesOutput:
      ListServicePipelineProvisionedResourcesOutputSchema,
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
    '/#X-Amz-Target=AwsProton20200720.ListServicePipelineProvisionedResources',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAwsproton20200720ListservicepipelineprovisionedresourcesModel.ListServicePipelineProvisionedResourcesQuery,
      headers:
        XAmzTargetAwsproton20200720ListservicepipelineprovisionedresourcesModel.ListServicePipelineProvisionedResourcesHeaders,
      body: 'ListServicePipelineProvisionedResourcesInput',
      response: {
        200: 'ListServicePipelineProvisionedResourcesOutput',
        480: 'ValidationException',
        481: 'AccessDeniedException',
        482: 'ThrottlingException',
        483: 'ResourceNotFoundException',
        484: 'InternalServerException',
      },
      detail: {
        tags: [],
        description: 'List provisioned resources for a service and pipeline with details.',
        operationId: 'ListServicePipelineProvisionedResources',
      },
    },
  )
