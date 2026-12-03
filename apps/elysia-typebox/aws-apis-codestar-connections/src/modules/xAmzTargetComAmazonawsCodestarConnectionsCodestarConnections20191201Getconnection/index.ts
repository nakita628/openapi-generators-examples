import { Elysia } from 'elysia'
import {
  AccountIdSchema,
  ConnectionSchema,
  ConnectionArnSchema,
  ConnectionNameSchema,
  ConnectionStatusSchema,
  GetConnectionInputSchema,
  GetConnectionOutputSchema,
  HostArnSchema,
  ProviderTypeSchema,
  ResourceNotFoundExceptionSchema,
  ResourceUnavailableExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetComAmazonawsCodestarConnectionsCodestarConnections20191201GetconnectionModel } from './model'

export const xAmzTargetComAmazonawsCodestarConnectionsCodestarConnections20191201Getconnection =
  new Elysia()
    .model({
      AccountId: AccountIdSchema,
      Connection: ConnectionSchema,
      ConnectionArn: ConnectionArnSchema,
      ConnectionName: ConnectionNameSchema,
      ConnectionStatus: ConnectionStatusSchema,
      GetConnectionInput: GetConnectionInputSchema,
      GetConnectionOutput: GetConnectionOutputSchema,
      HostArn: HostArnSchema,
      ProviderType: ProviderTypeSchema,
      ResourceNotFoundException: ResourceNotFoundExceptionSchema,
      ResourceUnavailableException: ResourceUnavailableExceptionSchema,
    })
    .post(
      '/#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.GetConnection',
      ({ headers, body }) => { throw new Error('Not implemented') },
      {
        headers:
          XAmzTargetComAmazonawsCodestarConnectionsCodestarConnections20191201GetconnectionModel.GetConnectionHeaders,
        body: 'GetConnectionInput',
        response: {
          200: 'GetConnectionOutput',
          480: 'ResourceNotFoundException',
          481: 'ResourceUnavailableException',
        },
        detail: {
          tags: [],
          description:
            'Returns the connection ARN and details such as status, owner, and provider type.',
          operationId: 'GetConnection',
        },
      },
    )
