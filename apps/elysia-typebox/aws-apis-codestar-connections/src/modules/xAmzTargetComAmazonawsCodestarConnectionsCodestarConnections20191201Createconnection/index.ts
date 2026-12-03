import { Elysia } from 'elysia'
import {
  ConnectionArnSchema,
  ConnectionNameSchema,
  CreateConnectionInputSchema,
  CreateConnectionOutputSchema,
  HostArnSchema,
  LimitExceededExceptionSchema,
  ProviderTypeSchema,
  ResourceNotFoundExceptionSchema,
  ResourceUnavailableExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
} from '../../components/schemas'
import { XAmzTargetComAmazonawsCodestarConnectionsCodestarConnections20191201CreateconnectionModel } from './model'

export const xAmzTargetComAmazonawsCodestarConnectionsCodestarConnections20191201Createconnection =
  new Elysia()
    .model({
      ConnectionArn: ConnectionArnSchema,
      ConnectionName: ConnectionNameSchema,
      CreateConnectionInput: CreateConnectionInputSchema,
      CreateConnectionOutput: CreateConnectionOutputSchema,
      HostArn: HostArnSchema,
      LimitExceededException: LimitExceededExceptionSchema,
      ProviderType: ProviderTypeSchema,
      ResourceNotFoundException: ResourceNotFoundExceptionSchema,
      ResourceUnavailableException: ResourceUnavailableExceptionSchema,
      Tag: TagSchema,
      TagKey: TagKeySchema,
      TagList: TagListSchema,
      TagValue: TagValueSchema,
    })
    .post(
      '/#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.CreateConnection',
      ({ headers, body }) => { throw new Error('Not implemented') },
      {
        headers:
          XAmzTargetComAmazonawsCodestarConnectionsCodestarConnections20191201CreateconnectionModel.CreateConnectionHeaders,
        body: 'CreateConnectionInput',
        response: {
          200: 'CreateConnectionOutput',
          480: 'LimitExceededException',
          481: 'ResourceNotFoundException',
          482: 'ResourceUnavailableException',
        },
        detail: {
          tags: [],
          description:
            'Creates a connection that can then be given to other AWS services like CodePipeline so that it can access third-party code repositories. The connection is in pending status until the third-party connection handshake is completed from the console.',
          operationId: 'CreateConnection',
        },
      },
    )
