import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ClientLimitExceededExceptionSchema,
  DescribeMappedResourceConfigurationOutputSchema,
  InvalidArgumentExceptionSchema,
  MappedResourceConfigurationListSchema,
  MappedResourceConfigurationListItemSchema,
  NextTokenSchema,
  ResourceARNSchema,
  ResourceNotFoundExceptionSchema,
  TypeSchema,
} from '../../components/schemas'
import { DescribemappedresourceconfigurationModel } from './model'

export const describemappedresourceconfiguration = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ClientLimitExceededException: ClientLimitExceededExceptionSchema,
    DescribeMappedResourceConfigurationOutput: DescribeMappedResourceConfigurationOutputSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    MappedResourceConfigurationList: MappedResourceConfigurationListSchema,
    MappedResourceConfigurationListItem: MappedResourceConfigurationListItemSchema,
    NextToken: NextTokenSchema,
    ResourceARN: ResourceARNSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Type: TypeSchema,
  })
  .post('/describeMappedResourceConfiguration', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: DescribemappedresourceconfigurationModel.DescribeMappedResourceConfigurationQuery,
    headers: DescribemappedresourceconfigurationModel.DescribeMappedResourceConfigurationHeaders,
    body: DescribemappedresourceconfigurationModel.DescribeMappedResourceConfigurationBody,
    response: {
      200: 'DescribeMappedResourceConfigurationOutput',
      480: 'ResourceNotFoundException',
      481: 'InvalidArgumentException',
      482: 'AccessDeniedException',
      483: 'ClientLimitExceededException',
    },
    detail: {
      tags: [],
      description:
        '<p>Returns the most current information about the stream. Either streamName or streamARN should be provided in the input.</p> <p>Returns the most current information about the stream. The <code>streamName</code> or <code>streamARN</code> should be provided in the input.</p>',
      operationId: 'DescribeMappedResourceConfiguration',
    },
  })
