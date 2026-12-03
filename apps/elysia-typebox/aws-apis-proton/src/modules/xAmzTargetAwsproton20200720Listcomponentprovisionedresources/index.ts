import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  EmptyNextTokenSchema,
  InternalServerExceptionSchema,
  ListComponentProvisionedResourcesInputSchema,
  ListComponentProvisionedResourcesOutputSchema,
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
import { XAmzTargetAwsproton20200720ListcomponentprovisionedresourcesModel } from './model'

export const xAmzTargetAwsproton20200720Listcomponentprovisionedresources = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    EmptyNextToken: EmptyNextTokenSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListComponentProvisionedResourcesInput: ListComponentProvisionedResourcesInputSchema,
    ListComponentProvisionedResourcesOutput: ListComponentProvisionedResourcesOutputSchema,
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
    '/#X-Amz-Target=AwsProton20200720.ListComponentProvisionedResources',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAwsproton20200720ListcomponentprovisionedresourcesModel.ListComponentProvisionedResourcesQuery,
      headers:
        XAmzTargetAwsproton20200720ListcomponentprovisionedresourcesModel.ListComponentProvisionedResourcesHeaders,
      body: 'ListComponentProvisionedResourcesInput',
      response: {
        200: 'ListComponentProvisionedResourcesOutput',
        480: 'ValidationException',
        481: 'AccessDeniedException',
        482: 'ThrottlingException',
        483: 'ResourceNotFoundException',
        484: 'InternalServerException',
      },
      detail: {
        tags: [],
        description:
          '<p>List provisioned resources for a component with details.</p> <p>For more information about components, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-components.html">Proton components</a> in the <i>Proton User Guide</i>.</p>',
        operationId: 'ListComponentProvisionedResources',
      },
    },
  )
