import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ClientLimitExceededExceptionSchema,
  DescribeMediaStorageConfigurationOutputSchema,
  InvalidArgumentExceptionSchema,
  MediaStorageConfigurationSchema,
  MediaStorageConfigurationStatusSchema,
  ResourceARNSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { DescribemediastorageconfigurationModel } from './model'

export const describemediastorageconfiguration = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ClientLimitExceededException: ClientLimitExceededExceptionSchema,
    DescribeMediaStorageConfigurationOutput: DescribeMediaStorageConfigurationOutputSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    MediaStorageConfiguration: MediaStorageConfigurationSchema,
    MediaStorageConfigurationStatus: MediaStorageConfigurationStatusSchema,
    ResourceARN: ResourceARNSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/describeMediaStorageConfiguration', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DescribemediastorageconfigurationModel.DescribeMediaStorageConfigurationHeaders,
    body: DescribemediastorageconfigurationModel.DescribeMediaStorageConfigurationBody,
    response: {
      200: 'DescribeMediaStorageConfigurationOutput',
      480: 'ResourceNotFoundException',
      481: 'InvalidArgumentException',
      482: 'AccessDeniedException',
      483: 'ClientLimitExceededException',
    },
    detail: {
      tags: [],
      description:
        'Returns the most current information about the channel. Specify the <code>ChannelName</code> or <code>ChannelARN</code> in the input.',
      operationId: 'DescribeMediaStorageConfiguration',
    },
  })
